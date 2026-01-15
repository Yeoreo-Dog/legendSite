import { NextResponse } from 'next/server';
import { withErrorHandling } from 'src/utils/apiHander';
import { prisma } from 'src/utils/prisma';

export const GET = withErrorHandling(async (req: Request) => {
  const data = await prisma.legend_site_guarantee_site.findMany({
    orderBy: {
      seq: 'asc', // 또는 'desc' 원할 경우
    },
  });

  return NextResponse.json({
    result: true,
    responseCode: 200,
    responseMsg: 'Success',
    data: data,
  });
});
