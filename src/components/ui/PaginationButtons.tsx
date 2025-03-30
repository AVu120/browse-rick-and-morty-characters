"use client";

import { ButtonGroup, IconButton, Pagination } from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface Props {
  count: number;
  pageSize: number;
  page: number;
  onChangePageNumber: (page: number) => void;
}

export const PaginationButtons = ({
  count,
  pageSize,
  page,
  onChangePageNumber,
}: Props) => {
  return (
    <Pagination.Root
      count={count}
      pageSize={pageSize}
      page={page}
      onPageChange={(e) => onChangePageNumber(e.page)}
      aria-label="Character list pagination"
    >
      <ButtonGroup variant="ghost" size="sm" aria-label="Pagination navigation">
        <Pagination.PrevTrigger asChild>
          <IconButton aria-label="Go to previous page">
            <LuChevronLeft />
          </IconButton>
        </Pagination.PrevTrigger>

        <Pagination.Items
          render={(page) => (
            <IconButton
              variant={{ base: "ghost", _selected: "outline" }}
              aria-label={`Go to page ${page.value}`}
            >
              {page.value}
            </IconButton>
          )}
        />

        <Pagination.NextTrigger asChild>
          <IconButton aria-label="Go to next page">
            <LuChevronRight />
          </IconButton>
        </Pagination.NextTrigger>
      </ButtonGroup>
    </Pagination.Root>
  );
};
