import slug from 'limax';

type Options = {
    dropPrecedingThe?: boolean;
    dropFollowingThe?: boolean;
}

export function generateSlugFromName(name: string, options?: Options): string {

    name = slug(name);

    if(options?.dropPrecedingThe == true) {
        name = name.replace(/^(the-)/,"");
    }

    if(options?.dropFollowingThe == true) {
        console.log(name);
        name = name.replace(/(-the)$/,"");
        console.log(name);
    }

    return name;
}