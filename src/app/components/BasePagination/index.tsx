"use client";
import {
  Pagination,
  PaginationItem,
  PaginationCursor,
} from "@heroui/pagination";

interface BasePaginationProps {
  total: number;
  onChange: (page: number) => void;
  className?: string;
  currentPage: number;
}

const BasePagination = ({
  total = 10,
  onChange,
  className,
  currentPage,
}: BasePaginationProps) => {
  return (
    <div className={`flex justify-center items-center w-full ${className}`}>
      <Pagination
        className=" dark font-stencil text-xs"
        variant="faded"
        size="sm"
        color="warning"
        showControls
        page={currentPage}
        total={total}
        onChange={(page: number) => {
          onChange(page);
        }}
      />
    </div>
  );
};
export default BasePagination;
