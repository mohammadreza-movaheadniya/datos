"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useCryptos } from "../hooks/useCryptos";
import useCryptosStore from "../store/store";
import { coinDataType } from "../type";
import Spinner from "../component/Spinner";
import Table from "../component/Table";

const Pagination = dynamic(() => import("../component/Pagination"), {
  ssr: false,
});

export default function Home() {
  // State
  const [start, setStart] = useState(1);
  const [limit, setLimit] = useState(10);
  const [isShowPagination, setIsShowPagination] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // zustand State
  const { isStaleCoins, changeStaleStatus } = useCryptosStore()


  const { data, isLoading, isError, error, isFetching, isStale } = useCryptos(
    start,
    limit,
    isStaleCoins
  );
  let { payload = [], totalCryptos = 0 } = data || {}

  let totalPage = Math.ceil(totalCryptos / limit)

  useEffect(() => {
    changeStaleStatus(isStale)
  }, [isStale])

  // for development
  console.log(data);


  if (isLoading) return <Spinner />;

  if (isError) return <div className="text-red-600">{(error as Error).message}</div>;

  return (

    <div className="p-4">
      <h1 className="text-xl font-bold mb-4 text-center">Top Cryptos</h1>
      
      {/* Table of cryptos */}
      <Table payload={payload} />

      {/* Button to show more and Pagination */}
      {!isShowPagination && !isFetching && (
        <div className="center-flex">

          <button
            type="button"
            className="mt-4 px-4 py-2 bg-blue-700 text-white rounded mx-auto "
            onClick={() => {
              setLimit(50);
              setIsShowPagination(true);
            }}
          >
            Show More
          </button>
        </div>
      )}

      {/* Loading  Spinner*/}
      {isFetching && <Spinner />}

      {/* Pagination */}
      <div>
        {isShowPagination && !isFetching && (
          <Pagination
            totalPages={totalPage}
            currentPage={currentPage}
            onPageChange={(page) => {
              setCurrentPage(page);
              setStart(limit * (page - 1) + 1);
            }}
          />
        )}
      </div>
    </div>
  );
}