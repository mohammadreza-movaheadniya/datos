import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
import type { ResponseType, coinDataType } from "../../../type";

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = req.nextUrl;
        const start = searchParams.get("start");
        const limit = searchParams.get("limit");
        let response = await axios(`https://api.coinmarketcap.com/data-api/v3/cryptocurrency/listing?start=${start}&limit=${limit}`)
        let datas = response.data;
        const filteredData: coinDataType[] = datas.data.cryptoCurrencyList.map((coin: any) => ({
            name: coin.name,
            symbol: coin.symbol,
            cmcRank: coin.cmcRank,
            price: coin.quotes[0].price.toFixed(2)
        }));


        return NextResponse.json<ResponseType>({
            payload: filteredData,
            totalCount: parseInt(datas.data.totalCount),
            timestamp: datas.status.timestamp
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message })

    }

}