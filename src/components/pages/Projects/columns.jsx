import { Avatar, Link, Typography } from "@mui/material";
export const COLUMNS = [
  { header: "Id", accessorKey: "id", hideOnMobile: true },
  {
    header: "Project",
    accessorKey: "project",
    cell: ({ row }) => (
      <Typography variant="body2" sx={{ fontWeight: "bold" }}>
        {row.original.project}
      </Typography>
    ),
  },
  {
    header: "Description",
    accessorKey: "description",
    hideOnMobile: true,
    cell: ({ row }) => (
      <Typography variant="body2" noWrap sx={{ maxWidth: 150 }}>
        {row.original.description}
      </Typography>
    ),
  },
  { header: "Technologies", accessorKey: "technologies" },
  {
    header: "Page-Link",
    accessorKey: "link",
    cell: ({ row }) => {
      const url = row.original.link;
      return (
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          color="primary"
          fontSize="0.9rem"
          sx={{
            display: "inline-block",
            maxWidth: 100,
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {url}
        </Link>
      );
    },
  },
  {
    header: "Image",
    accessorKey: "image",
    hideOnMobile: true,
    cell: ({ row }) => {
      const src = row.original.image;
      return <Avatar alt="preview" src={src} sx={{ width: 60, height: 60 }} />;
    },
  },
];
