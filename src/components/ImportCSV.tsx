import React from "react";
import Papa from "papaparse";

const ImportCSV = ({
  setProducts,
}: {
  setProducts: any;
}) => {
  const downloadTemplate = () => {
    const csv =
      "name,price,description\nPikachu,100000,Electric Pokemon";

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "template.csv";
    a.click();
  };

  const importCSV = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    Papa.parse(file, {
      header: true,

      complete: (results: any) => {
        const validated = results.data.filter(
          (item: any) =>
            item.name &&
            item.price &&
            item.description
        );

        setProducts((prev: any) => [
          ...prev,
          ...validated.map((item: any) => ({
            id: Date.now() + Math.random(),
            ...item,
          })),
        ]);
      },
    });
  };

  return (
    <div className="border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-4 rounded shadow">
      <h2 className="font-bold mb-4">
        Import CSV
      </h2>

      <button
        onClick={downloadTemplate}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Download Template
      </button>

      <input
        type="file"
        accept=".csv"
        onChange={importCSV}
        className="mt-4"
      />
    </div>
  );
};

export default ImportCSV;