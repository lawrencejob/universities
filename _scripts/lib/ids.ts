import slug from 'limax';

type Options = {
    dropPrecedingThe?: boolean;
    dropFollowingThe?: boolean;
    maxLengthBeforeAbbreviating?: number;
}

export function generateSlugFromName(input: string, options?: Options): string {

    let name = slug(input);

    if(options?.dropPrecedingThe == true) {
        name = name.replace(/^(the-)/,"");
    }

    if(options?.dropFollowingThe == true) {
        name = name.replace(/(-the)$/,"");
    }

    if (options?.maxLengthBeforeAbbreviating && name.length > options.maxLengthBeforeAbbreviating) {
        name = input.toLowerCase().split(/[\s-]/).map(s => s[0]).join("").replaceAll(/[\W_]/g, "");
    }

    return name;
}