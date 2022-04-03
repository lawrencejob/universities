import slug from 'limax';

type Options = {
    dropPrecedingThe: boolean
}

export function generateSlugFromName(name: string, options?: Options): string {

    name = slug(name);

    if(options?.dropPrecedingThe == true) {
        console.log('dropping a the');
        name = name.replace(/^(the-)/,"");
    }

    return name;
}