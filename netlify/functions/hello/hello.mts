/*
import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {

    console.log('Hola Mundo desde Hello Handler');

    return {
        statusCode: 200,
        body: JSON.stringify({
            message: 'Hola Mundo!!',
        }),
        headers: {
            'Content-Type': 'application/json'
        }
    }
};

export { handler };
*/

import type { Config, Context } from "@netlify/functions"

export default async (req: Request, context: Context) => {

    console.log('Hola Mundo desde Hello Handler');

    return new Response(JSON.stringify("Hello, world!!!"), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}

export const config: Config = {
    path: "/hello",
}