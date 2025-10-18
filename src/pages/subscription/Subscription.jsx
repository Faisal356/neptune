
import styles from "../../app.module.css";
import { useState } from "react";
import { DotsIcon } from "../../assets/svgicons/svgicons";
import usePagination from "../../hooks/usePagination";
import TableFooter from "../../components/table_footer/Table_footer";
import TableMenu from "../../components/table_menu/TableMenu";
import useSubscription from "../../hooks/useSubscription";
import Addsubscription from "../../components/model/add_subscription/AddSubscription";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import { FaPlus } from "react-icons/fa6";
import toggleMenu from "../../hooks/toggleMenu";
import ModalInput from "../../components/input/ModalInput";
import { BsEye } from "react-icons/bs";
import { Link } from "react-router-dom";
import NoFoundImage from "../../assets/images/text.png";
import {isSuperRole} from "../../libs/Role";


export default function Service() {
  const [tableMenu, setTableMenu] = useState(false);
  const [isShowDelete, setIsShowDelete] = useState(false);

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });
  const { subscription, setsubscription,error } = useSubscription(setLoading);
  const [itemId, setItemId] = useState(null);
  const [isShowModal, setIsShowModal] = useState(false);

  const {toggleRef} = toggleMenu(tableMenu);

  const [search, setSearch] = useState("");

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(subscription,search,"subscriptions");

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
    setTableMenu(null);
  };

  const tableMenuToggle = (subscriptionId) => {
    setTableMenu((prev) => (prev === subscriptionId ? null : subscriptionId));
    setItemId(subscriptionId);
  };

  
  const handleChange = (_name, value) => {
    setSearch(value);
  };


  return (
    <>
      <section className={styles.containertable}>
        {isShowModal && (
          createPortal(<Addsubscription
            setsubscription={setsubscription}
            hideModel={_handleModal}
          />,document.body)
        )}
        {isShowDelete && (
          createPortal(<DeleteModal
            onHide={() => setIsShowDelete(!isShowDelete)}
            onDelete={() => handleDeleteConfirmation(itemId)}
            loading={loading.delete}
            module="subscription"
          />,document.body)
        )}
        <div className={styles.upperhead}>
          <h4>Subscriptions</h4>
          {isSuperRole && <button
            type="submit"
            onClick={() => {
              _handleModal(true);
              setTableMenu(false);
            }}
          >
            <FaPlus/>Create Subscription
          </button>}
        </div>
        <form autoComplete="off">
          <ModalInput
            type="text"
            name="search"
            placeholder="Search"
            value={search}
            onChange={handleChange}
            className={styles.search}
          />
        </form>
        <div className={styles["table-container"]}>
        <div className={styles['table-bg']}>
          <table>
            <thead>
              <tr>
              <th>Subscription ID</th>
              <th>Subscription Name</th>
              {isSuperRole && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 &&
                currentItems.map((Subitem, index) => (
                  <tr key={index + 1} ref={index === currentItems.length -1 ? toggleRef:null}>
                    <td>{Subitem?.subscription_id}</td>
                    <td>{Subitem?.subscription_name}</td>
                   {isSuperRole && <td>
                      <Link to={`/subscriptiondtl?id=${Subitem.subscription_id}`} ><div
                        className={styles.viewIcon}
                      >
                        <BsEye/>
                      </div></Link>
                    </td>}
                  </tr>
                ))}
            </tbody>
            {error &&
              <h2 style={{ padding: "15px" }}>{error}</h2>
            }
          </table>
          {currentItems?.length === 0 && !loading.get && !error && <img src={NoFoundImage} className={styles.notFoundImage}/>}
          {loading.get && <TablePlaceholder count={4} columnsPerPage={10} />}
          </div>
        </div>
        <TableFooter
          currentPage={currentPage}
          totalPages={Math.ceil(totalItems / itemsPerPage)}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          setCurrentPage={setCurrentPage}
          setItemsPerPage={setItemsPerPage}
        />
      </section>
      <ToastContainer />
    </>
  );
}
