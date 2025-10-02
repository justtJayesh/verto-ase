import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    {
      id: 1,
      name: "CHAMPION® X ZARA PATCH T-SHIRT",
      price: 3000,
      imageUrl:
        "https://static.zara.net/assets/public/15ad/ff7d/e6ea4bafa8f6/98ff27f03ae9/04087374412-p/04087374412-p.jpg?ts=1758882850706&w=1500",
    },
    {
      id: 2,
      name: "RETRO FOOTBALL PRINT POLO SHIRT",
      price: 2950,
      imageUrl:
        "https://static.zara.net/assets/public/fe71/1b5d/4c6b499f8a27/2224d940f7b4/00962309250-e1/00962309250-e1.jpg?ts=1753370236496&w=1125",
    },
    {
      id: 3,
      name: "CABLE KNIT TEXTURED POLO SHIRT",
      price: 3550,
      imageUrl:
        "https://static.zara.net/assets/public/b06c/6251/5180487db368/026f7ac4fefe/00526339712-a1/00526339712-a1.jpg?ts=1758875847444&w=1900",
    },
    {
      id: 4,
      name: "RETRO FOOTBALL PRINT POLO SHIRT",
      price: 2950,
      imageUrl:
        "https://static.zara.net/assets/public/b903/43bf/57554930a1fe/725643c8a7b6/03665306401-a3/03665306401-a3.jpg?ts=1753346106386&w=1125",
    },
    {
      id: 5,
      name: "EMBROIDERED DRESS ZW COLLECTION",
      price: 5550,
      imageUrl:
        "https://static.zara.net/assets/public/dd36/f393/e238438e8f41/10e974015d79/04786315800-p/04786315800-p.jpg?ts=1758879360154&w=1500",
    },
    {
      id: 6,
      name: "FLORAL SATIN MINI DRESS",
      price: 4350,
      imageUrl:
        "https://static.zara.net/assets/public/3982/f9bb/d59542f5a245/c18d91d87254/08697441307-p/08697441307-p.jpg?ts=1757075446228&w=1500",
    },
    {
      id: 7,
      name: "TOP WITH SQUARE NECKLINE",
      price: 850,
      imageUrl:
        "https://static.zara.net/assets/public/db31/25af/76024c778b4d/41c13ed04b2e/04174824620-a3/04174824620-a3.jpg?ts=1756895488526&w=1125",
    },
    {
      id: 8,
      name: "PLUTO + MICKEY SWEATER HARRY LAMBERT FOR ZARA X DISNEY",
      price: 7550,
      imageUrl:
        "https://static.zara.net/assets/public/ac40/123f/ee66466d9303/9669db78fdb5/00021503716-e1/00021503716-e1.jpg?ts=1756982077306&w=1900",
    },
    {
      id: 9,
      name: "FLOWING SATIN SHIRT",
      price: 2950,
      imageUrl:
        "https://static.zara.net/assets/public/baa2/ac45/8e92477a95aa/4391db1ad6e9/07484173700-a2/07484173700-a2.jpg?ts=1758888882465&w=1125",
    },
  ];
  return NextResponse.json(products);
}
