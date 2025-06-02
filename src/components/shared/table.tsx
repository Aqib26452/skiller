import { Table, TableProps } from "antd";

type Props = {
  columns: TableProps<any>["columns"];
  data: TableProps<any>["dataSource"];
  className: TableProps<any>["className"];
};

export default function CustomTable({ columns, data, className }: Props) {
  return (
    <div className="bg-[#1E2344] p-4 rounded-md mt-6">
      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        bordered
        className={className}
      />
    </div>
  );
}
