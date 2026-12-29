export default async function fetchJson(url: string) {
    try {
        const data = await fetch(url)
        if (!data.ok) {
            throw new Error(`${data.status} - ${data.statusText}`);
        }
        return await data.json()
        // console.log(returned)
    } catch (e) {
        if(e instanceof Error)
            console.error(e.message);
    }
}