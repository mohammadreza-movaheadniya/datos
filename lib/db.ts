
import Dexie from "dexie";
import { coinDataType, totalCoinDataType } from "../type";

// create DB
const db = new Dexie("CryptoDB");

// set DB schema 
db.version(1).stores({
  cryptos: "cmcRank",
  totalCryptos: "id",
});

// Functions  // 

async function openDB() {
  await db.open();
  return db;
}

// save  coins to table   
export async function saveCryptos(cryptos: coinDataType[]) {
  const database = await openDB();
  const table = database.table<coinDataType, number>("cryptos");
  await table.bulkPut(cryptos);
}
// get coins from table
export async function getCryptosRange(start: number, limit: number) {
  const database = await openDB();
  const table = database.table<coinDataType, number>("cryptos");

  const all = await table.orderBy("cmcRank").toArray();
  return all.slice(start - 1, start - 1 + limit);
}

// save the totalCoin to table
export async function saveTotalCryptos(total: number) {
  const database = await openDB();
  const table = database.table<totalCoinDataType, string>("totalCryptos");
  await table.put({ id: "total", value: total });
}

// get totalCoin from table
export async function getTotalCryptos(): Promise<number | null> {
  const database = await openDB();
  const table = database.table<totalCoinDataType, string>("totalCryptos");

  const record = await table.get("total");
  return record ? record.value : null;
}
