export type Bar =  {
    studio: string;
    game: string;
    title: string;
    from: string;
    to: string;
    location: string;
    state: string;
    id:number,
    data?:history[],
    remark?:string,
    creator:string[],
    assitant:string[],
}

export type history = {
    title:string,
    from:string,
    to:string,
    location:string,
    hoster:string,
    id:number
            
}

export type StateKeyType = 'Running' | 'Stop' | 'Coming' | 'Past' 
