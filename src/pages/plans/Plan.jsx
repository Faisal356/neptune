// Plan.js
import React, { useState } from "react";
import styles from "../../pages/plans/plan.module.css";
import Plan1 from "../../assets/images/plan1.png";
import Plan2 from "../../assets/images/plan2.png";
import Plan3 from "../../assets/images/plan3.png";

function Plan() {
  const [checkboxes, setCheckboxes] = useState({
    basic: Array(4).fill(false),
    intermediate: Array(4).fill(false),
    advance: Array(4).fill(false)
  });

  const handleToggle = (plan, index) => {
    setCheckboxes(prevState => {
      const updatedCheckboxes = { ...prevState };
      updatedCheckboxes[plan][index] = !prevState[plan][index];
      return updatedCheckboxes;
    });
  };

  return (
    <section className={styles.plans}>
      <div className={styles["plans-list"]}>
        <div className={styles.plan}>
          <div className={styles["plan-head"]}>
            <img src={Plan1} alt="Plan 1" />
            <h2>Basic</h2>
            <span>
              $ <sup>10</sup>/month
            </span>
          </div>
          <div className={styles["plan-desc"]}>
            {checkboxes.basic.map((isChecked, index) => (
              <CheckCircle
                key={index}
                isChecked={isChecked}
                onToggle={() => handleToggle('basic', index)}
              />
            ))}
            <div className={styles.planBtn}>
              <button type="button">Select Plan</button>
            </div>
          </div>
        </div>
        <div className={styles.plan}>
          <div className={styles["plan-head"]}>
            <img src={Plan2} alt="Plan 2" />
            <h2>Intermediate</h2>
            <span>
              $ <sup>15</sup>/month
            </span>
          </div>
          <div className={styles["plan-desc"]}>
            {checkboxes.intermediate.map((isChecked, index) => (
              <CheckCircle
                key={index}
                isChecked={isChecked}
                onToggle={() => handleToggle('intermediate', index)}
              />
            ))}
            <div className={styles.planBtn}>
              <button type="button">Select Plan</button>
            </div>
          </div>
        </div>
        <div className={styles.plan}>
          <div className={styles["plan-head"]}>
            <img src={Plan3} alt="Plan 3" />
            <h2>Advance</h2>
            <span>
              $ <sup>20</sup>/month
            </span>
          </div>
          <div className={styles["plan-desc"]}>
            {checkboxes.advance.map((isChecked, index) => (
              <CheckCircle
                key={index}
                isChecked={isChecked}
                onToggle={() => handleToggle('advance', index)}
              />
            ))}
            <div className={styles.planBtn}>
              <button type="button">Select Plan</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Plan;
