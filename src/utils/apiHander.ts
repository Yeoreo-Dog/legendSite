import { NextResponse } from 'next/server';

export function withErrorHandling<T extends (req: Request) => Promise<Response>>(handler: T) {
  return async (req: Request): Promise<Response> => {
    try {
      return await handler(req);
    } catch (error: any) {
      console.error('API Error:', error);

      return NextResponse.json(
        {
          result: false,
          responseCode: 400,
          responseMsg: error.message || 'Unknown error',
          data: null,
        },
        { status: 400 }
      );
    }
  };
}
