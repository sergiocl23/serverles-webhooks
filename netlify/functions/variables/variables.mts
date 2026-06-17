import type { Config, Context } from "@netlify/functions"

export default async (req: Request, context: Context) => {

    const myImportantVariable = process.env.MY_IMPORTANT_VARIABLE;

    console.log(myImportantVariable);

    if (!myImportantVariable) {
        throw new Error('Missing MY_IMPORTANT_VARIABLE');
        // throw 'Missing MY_IMPORTANT_VARIABLE';
    }

    console.log('Hola Mundo desde los logs');

    return new Response(
        JSON.stringify({myImportantVariable}),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}

export const config: Config = {
    path: "/variables",
}