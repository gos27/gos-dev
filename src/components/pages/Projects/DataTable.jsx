import React, { useMemo, useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";
import {
  Table,
  TableContainer,
  TableHead,
  TableCell,
  TableBody,
  TableRow,
  Paper,
  Skeleton,
  TextField,
} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import MockData from "./MOCK_DATA.json";
import { COLUMNS } from "./columns";

const DataTable = () => {
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState([]);

  // Simulate fetch
  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      setTableData(MockData);
      setLoading(false);
    }, 2000); // fake loading
  }, []);

  const isMobile = useMediaQuery("(max-width:600px)");

  const columns = useMemo(() => {
    return isMobile ? COLUMNS.filter((col) => !col.hideOnMobile) : COLUMNS;
  }, [isMobile]);

  const data = useMemo(() => tableData, [tableData]);

  const table = useReactTable({
    data,
    columns,

    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: false,
  });

  // Hide columns on mobile

  return (
    <>
      {loading ? (
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            width: "100%",
            height: 500, // Set fixed height for loading state
            borderRadius: 2,
            mb: 3,
          }}
        />
      ) : (
        <TableContainer
          component={Paper}
          sx={{
            maxHeight: 600,
            borderRadius: 3,
            boxShadow: 4,
            mx: "auto",
            width: "95%",
            overflowX: "auto",
          }}
        >
          <TextField
            label="Search"
            variant="outlined"
            size="small"
            sx={{
              m: 2,
              width: { xs: "90%", sm: 250 },
            }}
          />
          <Table stickyHeader>
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  sx={{ backgroundColor: "#1976d2" }}
                >
                  {headerGroup.headers.map((header) => (
                    <TableCell
                      key={header.id}
                      sx={{ color: "#000", fontWeight: "bold" }}
                    >
                      <div>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>

            <TableBody>
              {table.getRowModel().rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    No data available.
                  </TableCell>
                </TableRow>
              )}
              {table.getRowModel().rows.map((row, rowIndex) => (
                <TableRow
                  key={row.id}
                  sx={{
                    "&:hover": { backgroundColor: "#f5f5f5" },
                    backgroundColor: rowIndex % 2 === 0 ? "#fafafa" : "white",
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      sx={{
                        padding: "8px 12px",
                        borderBottom: "1px solid #eee",
                      }}
                    >
                      {typeof cell.getContext().cell.value === "string" ? (
                        <Typography noWrap>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </Typography>
                      ) : (
                        flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Compound */}
          {/* <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={table.getFilteredRowModel().rows.length}
            rowsPerPage={pagination.pageSize}
            page={pagination.pageIndex}
            onPageChange={(event, newPage) => table.setPageIndex(newPage)}
            onRowsPerPageChange={(event) => {
              table.setPageSize(Number(event.target.value));
              table.setPageIndex(0);
            }}
          /> */}
        </TableContainer>
      )}
    </>
  );
};

export default DataTable;
