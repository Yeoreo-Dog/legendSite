import { NextResponse } from 'next/server';
import { GuaranteeSiteProps } from 'src/sections/guaranteeSite';
import { withErrorHandling } from 'src/utils/apiHander';
import { prisma } from 'src/utils/prisma';

export const POST = withErrorHandling(async (req: Request) => {
  const data: GuaranteeSiteProps = await req.json();

  const result = await prisma.$queryRaw<{ nextseq: bigint }[]>`
  SELECT COALESCE(MAX("seq"), 0) + 1 as nextseq
  FROM legend_site_guarantee_site`;

  const nextSeq = Number(result[0].nextseq);

  await prisma.legend_site_guarantee_site.create({
    data: { name: data.name, description: data.description, seq: nextSeq },
  });
  return NextResponse.json({
    result: true,
    responseCode: 200,
    responseMsg: 'Success',
  });
});
