import { useState } from "react";
const initialExpences = [
  {
    id: crypto.randomUUID(),
    expMonth: "August",
    expYear: 2025,
    expDay: 14,
    expTitle: "Bought Books",
    expAmount: 9000,
  },
  {
    id: crypto.randomUUID(),
    expMonth: "March",
    expYear: 2025,
    expDay: 25,
    expTitle: "Bought Computers",
    expAmount: 8950,
  },
  {
    id: crypto.randomUUID(),
    expMonth: "September",
    expYear: 2025,
    expDay: 22,
    expTitle: "Bough iWatch",
    expAmount: 20000,
  },
];

export default function App() {
  const [addExpences, setAddExpenses] = useState(false);
  const [formValue, setFormValue] = useState({
    id: crypto.randomUUID(),
    expTitle: "",
    expAmount: "",
  });
  const [addExpence, setAddExpence] = useState(initialExpences);

  function handleAddExpence(e) {
    e.preventDefault();
    if (!formValue.expTitle || !formValue.expAmount) return;
    if (
      formValue.expMonth > new Date().getMonth() ||
      formValue.expYear > new Date().getFullYear() ||
      formValue.expDay > new Date().getDate()
    ) {
      alert("Choose current date or date below");
      setAddExpenses(true);
    } else {
      setAddExpence((curr) => {
        return [...curr, formValue];
      });

      setFormValue({
        expFullDate: "",
        expTitle: "",
        expAmount: "",
      });

      setAddExpenses((value) => !value);
    }
  }

  function handleFormValueChange(e) {
    const { value, name } = e.target;
    if (name === "expFullDate") {
      let [expYear, expMonth, expDay] = value.split("-");

      expMonth = new Date(0, expMonth - 1).toLocaleString("default", {
        month: "long",
      });
      setFormValue((prev) => ({
        ...prev,
        expFullDate: value,
        expYear,
        expMonth,
        expDay,
      }));
    } else {
      setFormValue((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }
  function handleClick() {
    setAddExpenses((value) => !value);
  }

  function handleCancel(e) {
    e.preventDefault();
    setAddExpenses((value) => !value);
  }
  return (
    <div className="app">
      <Header onHandleClick={handleClick} />
      {addExpences && (
        <ExpenceForm
          formValue={formValue}
          onHandleFormValueChange={handleFormValueChange}
          onHandleAddExpense={handleAddExpence}
          onHandleCloseForm={handleCancel}
        />
      )}
      <TrackerBox addExpence={addExpence} />
    </div>
  );
}

function Header({ onHandleClick }) {
  return (
    <header>
      <h1>💰Expence Tracker</h1>
      <Button onClick={onHandleClick}>➕ Add Expences </Button>
    </header>
  );
}

function Button({ children, className, onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

function ExpenceForm({
  onHandleFormValueChange,
  formValue,
  onHandleAddExpense,
  onHandleCloseForm,
}) {
  return (
    <form>
      <Input
        type="text"
        placeholder="Expences Title...."
        onChange={onHandleFormValueChange}
        name="expTitle"
        value={formValue.expTitle}
      />
      <Input
        type="number"
        placeholder="Amoun....."
        onChange={onHandleFormValueChange}
        name="expAmount"
        value={formValue.expAmount}
      />
      <Input
        type="date"
        onChange={onHandleFormValueChange}
        name="expFullDate"
        value={formValue.expFullDate}
      />
      <div className="buttons-group">
        <Button className="btn-add" onClick={onHandleAddExpense}>
          ➕ Add Expence
        </Button>
        <Button onClick={onHandleCloseForm}>❌ Cancel</Button>
      </div>
    </form>
  );
}

function Input({ type, placeholder, onChange, value, name }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      name={name}
    />
  );
}

function TrackerBox({ addExpence }) {
  // const [isOpenExpence, setIsOpenExpense] = useState(false);
  // function handleChange() {
  //   setIsOpenExpense((value) => !value);
  // }

  const [filter, setFilter] = useState("all");
  let filteredItem;
  if (filter === "all") filteredItem = addExpence;
  if (filter === "2025")
    filteredItem = addExpence.slice().filter((item) => item.expYear === "2025");

  if (filter === "2024")
    filteredItem = addExpence.slice().filter((item) => item.expYear === "2024");

  if (filter === "2023")
    filteredItem = addExpence.slice().filter((item) => item.expYear === "2023");
  if (filter === "2022")
    filteredItem = addExpence.slice().filter((item) => item.expYear === "2022");
  if (filter === "2021")
    filteredItem = addExpence.slice().filter((item) => item.expYear === "2021");
  if (filter === "2020")
    filteredItem = addExpence.slice().filter((item) => item.expYear === "2020");
  function handleChangeFilter(e) {
    setFilter(e.target.value);
  }
  return (
    <div className="tracker-box">
      <Filter onHandleChangeFilter={handleChangeFilter} filter={filter} />
      <TrackerMonths filteredItem={filteredItem} addExpence={addExpence} />
      {filteredItem.map(
        (expense) => initialExpences.length && <Expences expense={expense} />
      )}
    </div>
  );
}

function Filter({ onHandleChangeFilter, filter }) {
  return (
    <div className="filter-year">
      <h3>Filter By Year</h3>
      <select onChange={onHandleChangeFilter} value={filter}>
        <option value="all">All</option>
        <option value="2025">2025</option>
        <option value="2024">2024</option>
        <option value="2023">2023</option>
        <option value="2022">2022</option>
        <option value="2021">2021</option>
        <option value="2020">2020</option>
      </select>
    </div>
  );
}

function TrackerMonths({ filteredItem, addExpence }) {
  const monthlyBudget = 10000;
  return (
    <div className="tracker-months">
      {[
        "January",
        "February",
        "March",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ].map((m) => {
        const monthExpenses = addExpence.filter(
          (exp) => exp.expMonth.toLowerCase() === m.toLowerCase()
        );

        return (
          <Month
            key={m}
            month={m.substring(0, 3)}
            expenses={monthExpenses}
            monthlyBudget={monthlyBudget}
          />
        );
      })}
    </div>
  );
}

function Month({ month, expenses, monthlyBudget }) {
  const totalExpense = expenses.reduce((sum, exp) => sum + exp.expAmount, 0);
  const progressHeight = Math.min((totalExpense / monthlyBudget) * 100, 100);
  return (
    <div className="month">
      <div className="status-bar">
        <div
          className="progress"
          style={{ height: `${progressHeight}%` }}
        ></div>
      </div>
      <p>{month}</p>
    </div>
  );
}

function Expences({ expense }) {
  return (
    <div className="expences">
      <div className="item-and-date">
        <div className="item">
          <p className="exp-month">{expense.expMonth}</p>
          <p className="exp-year">{expense.expYear}</p>
          <p className="exp-day">{expense.expDay}</p>
        </div>
        <div>{expense.expTitle}</div>
      </div>
      <div className="exp-amount">
        <p>${expense.expAmount}</p>
      </div>
    </div>
  );
}
