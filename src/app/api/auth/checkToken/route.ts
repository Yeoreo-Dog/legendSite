import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import { JWT_BEARER } from 'src/store/constants';
import { withErrorHandling } from 'src/utils/apiHander';
import { prisma } from 'src/utils/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export const POST = withErrorHandling(async (req: Request) => {
  const { selectFlag } = await req.json();

  const token = req.headers.get('authorization')?.substring(JWT_BEARER.length);

  let user: any;

  if (!token) {
    throw new Error('토큰이 없습니다. 새로고침 후 재로그인해주세요.');
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    user = decoded;

    if (selectFlag) {
      user = await prisma.legend_site_user.findUnique({ where: { id: user.id } });
    }
  } catch (err) {
    localStorage.removeItem('serviceToken');
    throw new Error('세션이 만료되었습니다. 새로고침 후 재로그인해주세요.');
  }

  return NextResponse.json({
    result: true,
    responseCode: 200,
    responseMsg: 'Success',
    data: {
      id: user.id,
      email: user.email,
      name: user.name,
      nickname: user.nickname,
      telephone: user.telephone,
      adminYn: user.admin_yn,
      point: user.point,
    },
  });
});
