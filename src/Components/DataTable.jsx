import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilteredData } from "../redux/tableSlice";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const DataTable = () => {
  const dispatch = useDispatch();
  const { data, filteredData } = useSelector((state) => state.table);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  //  Global Search
  useEffect(() => {
    const filtered = data.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
    dispatch(setFilteredData(filtered));
    setCurrentPage(1);
  }, [search, data, dispatch]);

  //pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  //sorting
  const handleSort = (key) => {
    const sorted = [...filteredData].sort((a, b) => (a[key] > b[key] ? 1 : -1));
    dispatch(setFilteredData(sorted));
  };

  const activeCount = filteredData.filter((i) => i.status === "Active").length;

  // Excel data downloaded function
  const handleDownloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Accounts");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(file, "accounts-data.xlsx");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/*  Header  */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Account Lists</h1>
        <p className="text-gray-500">Here's are the lists of your accounts</p>
      </div>

      {/* Stats Cards  */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-500 text-sm">Total Records</p>
          <h2 className="text-2xl font-bold">{filteredData.length}</h2>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-500 text-sm">Active Users</p>
          <h2 className="text-2xl font-bold text-green-600">{activeCount}</h2>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-500 text-sm">Inactive Users</p>
          <h2 className="text-2xl font-bold text-red-500">
            {filteredData.length - activeCount}
          </h2>
        </div>
      </div>

      {/* Search + Excel Download */}
      <div className="bg-white p-4 rounded-lg shadow mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <input
          type="text"
          placeholder="🔍 Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <button
          onClick={handleDownloadExcel}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
        >
          Download Excel
        </button>
      </div>

      {/*Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              {["name", "email", "phone", "company", "status"].map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="px-4 py-3 cursor-pointer uppercase text-xs tracking-wide text-gray-600"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((item, index) => (
                <tr
                  key={item.id}
                  className={`border-t ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50`}
                >
                  <td className="px-4 py-2">{item.name}</td>
                  <td className="px-4 py-2">{item.email}</td>
                  <td className="px-4 py-2">{item.phone}</td>
                  <td className="px-4 py-2">{item.company}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination*/}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
        >
          Prev
        </button>

        {/* Page Indicator */}
        <span className="text-sm font-medium text-gray-700">
          Page <span className="font-semibold">{currentPage}</span> of
          <span className="font-semibold">{totalPages}</span>
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;
