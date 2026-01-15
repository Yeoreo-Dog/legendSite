import { NextResponse } from 'next/server';
import { getKoreaNewDate } from 'src/routes/utils';
import { UserProps } from 'src/sections/auth/sign-up-centered-view';
import { N } from 'src/store/constants';
import { withErrorHandling } from 'src/utils/apiHander';
import { prisma } from 'src/utils/prisma';

export const POST = withErrorHandling(async (req: Request) => {
  const data: UserProps = await req.json();
  const existUser = await prisma.legend_site_user.findUnique({ where: { id: data.id } });

  if (existUser) {
    throw new Error('중복된 아이디입니다.');
  }
  await prisma.legend_site_user.create({
    data: {
      id: data.id,
      pwd: data.pwd,
      email: data.email,
      name: data.name,
      telephone: data.telephone.replaceAll('-', ''),
      nickname: data.nickname,
      reg_date: getKoreaNewDate(),
      recommend_user: data.recommendUser,
      point: 0,
      admin_yn: N,
    },
  });
  return NextResponse.json({
    result: true,
    responseCode: 200,
    responseMsg: 'Success',
  });
});
