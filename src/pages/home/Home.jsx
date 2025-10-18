import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaPlus } from "react-icons/fa6";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "../../app.module.css";
import myImage from "../../assets/images/img1.png";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import ModalInput from "../../components/input/ModalInput";
import Modal from "../../components/model/add_user_modal/Modal";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import Renew from "../../components/model/renew/Renew";
import Upgrade from "../../components/model/upgrade/Upgrade";
import TableFooter from "../../components/table_footer/Table_footer";
import toggleMenu from "../../hooks/toggleMenu";
import usePagination from "../../hooks/usePagination";
import useUser from "../../hooks/useUser";
import SideDetail from "../../components/sideDetail/SideDetail";
import UserService from "../../services/UserService";
import { BsEye } from "react-icons/bs";
import NoFoundImage from "../../assets/images/text.png"

const Home = function () {
  const [isShowModal, setIsShowModal] = useState(false);
  const [isShowDeleteUser, setIsShowDeleteUser] = useState(false);
  const [tableMenu, setTableMenu] = useState(false);
  const [selectedData, setSelectedData] = useState(false);
  const [isUpgradeModal, setIsUpgradeModal] = useState(false);
  const [isRenewModal, setIsRenewModal] = useState(false);
  const [sideDetailToogle, setSideDetailToogle] = useState(false);

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });

  const { users, setUsers, error } = useUser(setLoading);

  const [search, setSearch] = useState(null);

  const [expandedItems, setExpandedItems] = useState([]);

  const toggleItem = (index) => {
    setExpandedItems((prevExpandedItems) => {
      const newExpandedItems = [...prevExpandedItems];
      newExpandedItems[index] = !newExpandedItems[index];
      return newExpandedItems;
    });
  };

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(users, search, "users");

  const { toggleRef } = toggleMenu(tableMenu);

  const handleDelete = async () => {
    setLoading((prev) => ({ ...prev, delete: true }));
    UserService.deleteUserById(selectedData.user_id)
      .then((response) => {
        if (response.data.status === 200) {
          setIsShowDeleteUser(false);
          setUsers(
            users.filter((item) => item.user_id !== selectedData.user_id)
          );
        }
        toast(response.data.msg);
        setLoading((prev) => ({ ...prev, delete: false }));
      })
      .catch((error) => {
        toast(error.response.data.msg);
        setLoading((prev) => ({ ...prev, delete: false }));
      });
  };

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
    if(!sideDetailToogle){
      setSelectedData(null);
    }
  };

  const deleteUserModal = () => {
    setIsShowDeleteUser(!isShowDeleteUser);
    setSideDetailToogle(null);
  };


  const selectedUsers = (item) => {
    setSideDetailToogle((prev) => (prev === item.email ? null : item?.email));
    setSelectedData(item)
  }

  // const upgradeModal = () => {
  //   setIsUpgradeModal(!isUpgradeModal);
  // };

  // const renewModal = () => {
  //   setIsRenewModal(!isRenewModal);
  // };

  const handleChange = (name, value) => {
    setSearch(value);
  };

  return (
    <>
      <section className={styles.containertable}>
        {isShowDeleteUser &&
          createPortal(
            <DeleteModal
              onHide={deleteUserModal}
              onDelete={handleDelete}
              loading={loading.delete}
              module="user"
            />,
            document.body
          )}

        {isShowModal &&
          createPortal(
            <Modal
              hideModal={_handleModal}
              setUsers={setUsers}
              selectedData={selectedData}
            />,
            document.body
          )}
        {/* {isUpgradeModal &&
          createPortal(
            <Upgrade
              hideModal={upgradeModal}
              selectedData={selectedData}
              setSelectedData={setSelectedData}
              setUsers={setUsers}
              users={users}
            />,
            document.body
          )}
        {isRenewModal &&
          createPortal(
            <Renew
              hideModal={renewModal}
              selectedData={selectedData}
              setSelectedData={setSelectedData}
              setUsers={setUsers}
              users={users}
            />,
            document.body
          )} */}
        <div className={styles.upperhead}>
          <h4>Users</h4>
          {!sideDetailToogle && <button
            type="submit"
            onClick={() => {
              _handleModal(true);
              setTableMenu(false);
            }}
          >
            <FaPlus /> Create User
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
        <div
          className={`${styles["table-container"]} ${selectedData?.email ? styles.tableFlexContainer : ""
            }`}
        >
          <div className={styles['table-bg']}>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  {/* <th>Client ID</th> */}
                  <th>Email Address</th>
                  <th>Organization</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 &&
                  currentItems?.map((item, index) => (
                    <tr
                      key={index}
                      ref={
                        currentItems[currentItems.length - 1] ? toggleRef : null
                      }
                    >
                      <td>
                        <div className={styles["table-flex"]}>
                          <img
                            src={myImage}
                            alt=""
                            className={styles["table-img"]}
                          />
                          {item?.username}
                        </div>
                      </td>
                      {/* <td>
                        {expandedItems[index] || item.client_id?.length <= 8
                          ? item.client_id
                          : item.client_id?.slice(0, 8) + "..."}
                        {item.client_id?.length > 8 && (
                          <span
                            onClick={() => toggleItem(index)}
                            style={{ cursor: "pointer" }}
                          >
                            {expandedItems[index] ? "less" : "more"}
                          </span>
                        )}
                      </td> */}
                      <td>{item?.email}</td>
                      <td>{item?.organization_name}</td>
                      {/* <td>{item?.role_name}</td>
                      <td>{item?.role_type}</td> */}
                      <td><div className={styles.viewIcon} onClick={() => selectedUsers(item)}><BsEye/></div></td>
                      </tr>
                  ))}
                {error && <h2 style={{ padding: "15px" }}>{error}</h2>}
              </tbody>
            </table>
            {currentItems?.length === 0 && !loading.get && !error && <img src={NoFoundImage} className={styles.notFoundImage}/>}
            {loading.get && <TablePlaceholder count={4} columnsPerPage={10} />}
          </div>
          {sideDetailToogle && !isShowModal && (
            <SideDetail
              selectedData={selectedData}
              setSideDetailToogle={setSideDetailToogle}
              handleDelete={deleteUserModal}
              handleUpdate={_handleModal}
              // upgradeModal={upgradeModal}
              // renewModal={renewModal}
              // isRenewModal={isRenewModal}
              // isUpgradeModal={isUpgradeModal}
            />
          )}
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
};

export default Home;
