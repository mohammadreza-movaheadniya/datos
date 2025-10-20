import { coinDataType } from "../type"

const Table = ({ payload }: { payload: coinDataType[] }) => {
    return (
        <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-blue-700">
                <tr className="[&>*]:px-4 [&>*]:py-2 [&>*]:text-left">
                    <th> Rank</th>
                    <th>Name</th>
                    <th>Symbol</th>
                    <th>Price ($)</th>
                </tr>
            </thead>
            <tbody>
                {payload.map((coin: coinDataType) => (
                    <tr key={coin.cmcRank} className="border-t hover:bg-blue-700 transition [&>*]:px-4 [&>*]:py-2">
                        <td >{coin.cmcRank}</td>
                        <td className="font-medium">{coin.name}</td>
                        <td>{coin.symbol}</td>
                        <td>{coin.price}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default Table