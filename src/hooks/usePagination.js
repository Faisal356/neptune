import { useEffect, useState } from "react";

const usePagination = (data, search = "",type) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [currentItems, setCurrentItems] = useState([]);

  useEffect(() => {
    let filteredData = data;
    if (search) {
      if (type === "users") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.username.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "roles") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.role_name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "labels") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.label_name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "organizations") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.organization_name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "subscriptions") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.subscription_name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "prompts") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "settings") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "agents") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.agent_name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "files") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.document_name.toLowerCase().includes(lowercasedSearch)
        );
      } else if (type === "permissions") {
        const lowercasedSearch = search.toLowerCase();
        filteredData = data.filter((item) =>
          item.toLowerCase().includes(lowercasedSearch)
        );
      }else if (type === "logs") {
        filteredData = [...data];
      }
    }
    setTotalItems(filteredData?.length);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    filteredData?.length > 0 && setCurrentItems(filteredData?.slice(indexOfFirstItem, indexOfLastItem));
  }, [data, currentPage, itemsPerPage, search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage
  }
}

export default usePagination;
