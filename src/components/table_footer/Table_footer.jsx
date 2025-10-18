import React from "react";
import styles from "../table_footer/table_footer.module.css"
import { BsThreeDots } from "react-icons/bs";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

function Pagination({
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  setCurrentPage,
  setItemsPerPage,
}) {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const onPageChange = (page) =>{
    setCurrentPage(page);
  }

  const handleItemsPerPage = (items) => {
    if(items){
     setItemsPerPage(items);
     setCurrentPage(1)
    }
  }

  return (
    <>
      <section className={styles['pagination-content-dash']}>
        <span style={{paddingRight:'20px'}}>Total {totalItems} items</span>
        <nav>
          <ul className={styles['pagination-dash']}>
            <li
              className={`${styles['page-item-dash']} ${
                currentPage === 1 ? styles['dash-disabled'] : ""
              }`}
            >
              <a
                className={styles['page-link']}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <span><FaArrowLeft/></span>
              </a>
            </li>
            {pageNumbers.map(
              (page, index) =>
                ((index >= currentPage - 2 && index <= currentPage + 1) || // Display the first 4 pages
                  (index === 4 && currentPage >= 5) || // Display the 5th page when currentPage is 5 or greater
                  index === pageNumbers.length - 1) && (
                  <li
                    key={page}
                    className={`${styles['page-item-dash']} ${
                      currentPage === page ? styles['active-page'] : ""
                    }`}
                  >
                    <a
                      className={styles['page-link-number']}
                      onClick={() => handlePageChange(page)}
                    >
                      {index === 4 &&
                      currentPage >= 5 &&
                      currentPage + 1 < totalPages
                        ? <BsThreeDots/>
                        : page}
                    </a>
                  </li>
                )
            )}
            <li
              className={`${styles['page-item-dash']} ${
                currentPage === totalPages ? styles['dash-disabled'] : ""
              }`}
            >
              <a
                className={styles['page-link']}
                onClick={() => handlePageChange(currentPage + 1)}
              >
              <span><FaArrowRight/></span>
              </a>
            </li>
          </ul>
        </nav>
        <div className={styles['page-sort-dash']}>
          <select
            className={styles["page-sort-select"]}
            value={itemsPerPage}
            onChange={(e) => handleItemsPerPage(+e.target.value)}
          >
            <option value="10">10/&nbsp;page</option>
            <option value="25">25/&nbsp;page</option>
            <option value="50">50/&nbsp;page</option>
            <option value="100">100&nbsp;/page</option>
          </select>
          <span>Go To</span>
          <input
            type="text"
            className={styles["page-sort-input"]}
            value={currentPage}
            id="goto"
            onChange={(e) => setCurrentPage(+e.target.value)}
          />
        </div>
      </section>
    </>
  );
}

export default Pagination;

