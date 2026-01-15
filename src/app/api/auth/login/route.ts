import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import { getIp, getKoreaNewDate } from 'src/routes/utils';
import { withErrorHandling } from 'src/utils/apiHander';
import { prisma } from 'src/utils/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export const POST = withErrorHandling(async (req: Request) => {
  const { id, pwd } = await req.json();
  const user = await prisma.legend_site_user.findUnique({ where: { id } });

  const ip = getIp(req);

  if (!user || user.pwd !== pwd) {
    throw new Error('로그인 정보가 일치하지 않습니다.');
  }

  const serviceToken = jwt.sign(user, JWT_SECRET, { expiresIn: '72h' });

  await prisma.legend_site_user.update({
    where: { id: id },
    data: { last_login_ip: ip, last_login_date: getKoreaNewDate() },
  });

  return NextResponse.json({
    result: true,
    responseCode: 200,
    responseMsg: 'Success',
    data: {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        nickname: user.nickname,
        telephone: user.telephone,
        adminYn: user.admin_yn,
        point: user.point,
      },
      serviceToken,
    },
  });
});
