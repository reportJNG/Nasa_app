
  const KEY=process.env.NEXT_PUBLIC_Nasa_API;
  export type rnasa={
    date:string,title:string,explanation:string,hdurl:string;
  }
  export const nasaloader=async():Promise<rnasa>=>{
        if(!KEY){
            throw new Error("Api Failed call");
        }
        const apiURL = `https://api.nasa.gov/planetary/apod?api_key=${KEY}&count=1`;

        const res = await fetch(apiURL);
        if(!res.ok){
          throw new Error('failed call');
        }
        const data = await res.json();
        const item=data[0];
        return{
           date: item.date,
          title: item.title,
          explanation: item.explanation,
          hdurl: item.hdurl,
        };
  };
