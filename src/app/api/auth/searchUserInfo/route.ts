import { NextResponse } from 'next/server';
import { UserProps } from 'src/sections/auth/sign-up-centered-view';
import { withErrorHandling } from 'src/utils/apiHander';
import { prisma } from 'src/utils/prisma';

export const POST = withErrorHandling(async (req: Request) => {
  const data: UserProps = await req.json();
  const user = await prisma.legend_site_user.findUnique({ where: { id: data.id } });

  return NextResponse.json({
    result: true,
    responseCode: 200,
    responseMsg: 'Success',
    data: user,
  });
});
