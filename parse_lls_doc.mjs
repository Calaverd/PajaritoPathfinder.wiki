/**
 * Helper script used to transform the generated doc.json of the lua language server
 * into propper markdown
 *
 * Generate the doc.json first, then pass its path, from the root of the wiki:
 *   lua-language-server --doc=<path to the library>/pajarito --doc_out_path=<out dir>
 *   node parse_lls_doc.mjs <out dir>/doc.json
 */
import fs from 'fs';

const data = JSON.parse(fs.readFileSync(process.argv[2] ?? './doc.json', 'utf8'));

// The entries without a file are the settings of the language
// server, and the variables are globals, like the module path
const clean_data = data.filter(section=>
    section.defines?.[0]?.file && section.type !== 'variable')

// Newer versions of the language server give the positions as [line, column]
const position = (start)=> Array.isArray(start) ? start[0]*100000 + start[1] : start;

const param_rgx_str = /@\*param\*.*$/gm;
const return_rgx_str = /@\*return\*.*$/gm;
const example_code_str = /```lua(.|\s)*```/gm;
const extra_sp_rgx = /(?<=\S)\s+(?=\w)/gm; 

function descFunction(sub, object, param_des, return_des){
    const base = sub.extends ? sub.extends : sub;
    object.args = base.args.map(args=>{
        let def = {}


        if(args.name) {
            def.name = args.name
            def.scope = args.type
            def.type = args.view
        }else{
            def.name = args.type
            def.type = args.view
        }
        def.description = param_des[args.name] ?? ''
        return def
    })
    object.returns = (base.returns ?? []).map(val=>{
        let def = {}
        def.scope = val.type;
        def.type = val.view;
        def.name = val.name;
        def.description = Object.entries(return_des ?? {})?.at(0)?.join(' ') ?? '';
        return def
    })
    object.call = base.view ?? ''
    return object
}

let new_tree = { types:[], classes:{} }
clean_data.forEach(section=>{
    const section_type = section.defines[0].type
    if (section_type !== 'tablefield') {
        let sub = section.fields ?? [];
        if (section.type === 'type' && sub.length === 0) {
            new_tree.types.push(section.name)
        }else{
            // what is @private is not part of the documentation
            sub = sub.filter(def=>def.visible !== 'private')
                     .sort((a,b)=> position(a.extends.start) - position(b.extends.start) );
            const [section_description, _a, _b] = clearDescription(section.desc?? '')
            let content = { 
                description: section_description , methods: {}, fields: {}, functions: {} }

            sub.forEach( def=>{
                let object = {}
                const name = def.name
                const [description, params_desc, return_desc] = clearDescription(def.desc ?? '')
                object.description = description
                if (def.type.includes('method')) {
                    content.methods[name] = descFunction(def, object, params_desc, return_desc);
                    return;
                }
                if (def.extends.type.includes('function')) {
                    content.functions[name] = descFunction(def, object, params_desc, return_desc);
                    return;
                }
                object.type = def.extends.view;
                object.name = name;
                content.fields[name] = object
                //console.log(' field  > ',object);
            })
            new_tree.classes[section.name] = content
        }
    }
})

function buildContentEntries(saved_params) {
    let entries = {}
    saved_params.forEach(x=>{
        const pdescription = x.match(/(?<=—).*$/)[0] ?? '';
        const name = x.match(/`.*`/)[0].replaceAll('`','');
        entries[name] = pdescription
    })
    return entries
}

function clearDescription(description) {
    const param_descriptions = buildContentEntries(description.match(param_rgx_str) ?? [] )
    const return_descriptions = buildContentEntries(description.match(return_rgx_str) ?? [] )

    const stripParams = (str)=>str.replaceAll(param_rgx_str,'')
                            .replaceAll(return_rgx_str,'');
    const cleanString = (str)=>str.split('\n').join(' ')
                            .split('\\').map(x=>x.replaceAll(extra_sp_rgx,' ')).join('\n\n');

    description = stripParams(description);

    const examples = description.match(example_code_str) ?? [];
    const delimiter = '\nñandrejo_exampleñ\n';
    description = description.replaceAll(example_code_str, delimiter);
    const composed = description.split(delimiter)

    let str_build = ''
    composed.forEach( (val,index)=>{
        str_build+= cleanString(val).replaceAll(/\s+(?=\n)/gm,'');
        if (examples[index]) {
            str_build+=`\n\n${examples[index]}\n`
        }
    })

    return [str_build, param_descriptions, return_descriptions]
}

function formatDescArg(str){
    if (str.length > 0) {
        let new_str = str[str.length-1] !== '.' ? str+'.' : str;
        new_str = new_str.trim();
        new_str = new_str[0].toUpperCase() + new_str.slice(1);
        return new_str;
    }
    return str;
}

function formatArgs(arg) {
    if (!arg) {
        return '';
    }
    const name = arg.name ? `*${arg.name}*` : '';
    const type = arg.type ? `\`${arg.type}\`` : '';
    return `${name} ${type} ${formatDescArg(arg.description ?? '')}`.trim();
}


function methodSection([name,content]){
    const description = content.description ?? ''
    const codeb = "```"
    const args = content.args.filter(arg=>arg?.name!=='self');
    const returns = content.returns;
    let args_text = '';
    let returns_text = '';
    if (args.length > 0) {
        args_text= `\n\n- Argument${ args.length > 1 ? 's' : '' }:\n`
        const list = args.map( 
          arg=>(`  - `+formatArgs(arg)).replaceAll(extra_sp_rgx,' '));
        args_text += list.join('\n')+'\n';
    }
    if (returns.length > 0) {
        returns_text= `\n\n- Returns:\n`
        const list = returns.map(
          arg=>(`  - `+formatArgs(arg)).replaceAll(extra_sp_rgx,' '));
        returns_text += list.join('\n')+'\n';
    }
    return (`### ${name}\n\n`+
           `${codeb}lua\n`+
           `${content.call}\n`+
           `${codeb}\n\n`+
           `${description}`.trim()+
           `${args_text}`+
           `${returns_text}`
           ).replace(/^[\r|\n]+/gm,'\n').trim();
}

function cretateClassDoc([name,contenidos]) {
    const fields = Object.entries(contenidos.fields).filter(([name])=>name!=='__index');
    const methods = Object.entries(contenidos.methods);
    const functions = Object.entries(contenidos.functions);
    let fields_texts = ''
    if (fields.length > 0) {
        fields_texts= '## Fields\n\n'+
            fields.map(
          ([_,arg])=>(`- `+formatArgs(arg)).replaceAll(extra_sp_rgx,' ')).join('\n')+'\n';
    }
    let functions_text = ''
    if ( functions.length > 0) {
        functions_text = '## Functions\n\n'+
          `${ functions.map( methodSection ).join('\n\n')}`+'\n';
    }
    let methods_text = ''
    if ( methods.length > 0) {
        methods_text = '## Methods\n\n'+
          `${ methods.map( methodSection ).join('\n\n') }`;
    }
    let file_text = `# ${name}\n\n`+
                    `${ contenidos.description }\n\n`+
                    `${ fields_texts }\n`+
                    `${ functions_text}\n`+
                    `${ methods_text  }\n`
                    .replaceAll(/^[\r|\n]+/gm,'\n')


    fs.writeFile(`./docs/${name}.md`, file_text, function(err) {
        if (err) {
            console.log(err);
        }
    });
}

Object.entries(new_tree.classes).forEach( cretateClassDoc )

/*
fs.writeFile("human.json", JSON.stringify(new_tree,null,2), function(err) {
    if (err) {
        console.log(err);
    }
});*/
