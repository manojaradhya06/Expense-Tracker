import React, { useState,useEffect } from 'react'
import './Expense.css'

const Expense = () => {

    const [expense, setExpense] = useState("")
    const [amount, setAmount] = useState("")
    const [transactions, setTransaction] = useState(
        JSON.parse(localStorage.getItem('transactions')) || []
    );

    useEffect(() => {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }, [transactions]);

    const addExpense = (e) => {
        setExpense(e.target.value)
    }

    const addAmount = (e) => {
        setAmount(e.target.value)
    }

    const handleTransaction = () => {
        if (!expense.trim() || !/^[A-Za-z\s]+$/.test(expense)) {
            alert("Please enter valid text (letters only)");
            return;
        }

        if (isNaN(amount) || amount.trim() === "") {
            alert("Please enter a valid number for amount!");
            return;
        }

        const newTransaction = {
            id: Date.now(),
            text: expense,
            amount: Number(amount)
        };

        setTransaction([...transactions, newTransaction]);

        setExpense("")
        setAmount("")

    }
    const amounts = transactions.map(t => t.amount)

    const totalBalance = amounts.reduce((acc, item) => acc + item, 0)

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)

    const expenses = amounts
        .filter(item => item < 0)
        .reduce((acc, item) => acc + item, 0);

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset all transactions?")) {
            setExpense("");
            setAmount("");
            setTransaction([]);
        }
    }



    return (
        <div className='container'>
            <div className='title'>
                <h1>Expense Tracker</h1>
            </div>
            <div className='balance-sec'>
                <h3>BALANCE</h3>
                <h2 className='balance'>{`$${totalBalance}`}</h2>
            </div>
            <div className='income-expense'>
                <div>
                    <h4>INCOME</h4>
                    <h2 className='money income'>{`$${income}`}</h2>
                </div><hr />
                <div>
                    <h4>EXPENSE</h4>
                    <h2 className='money expense'>${Math.abs(expenses)}</h2>
                </div>
            </div>
            <div className='history-sec'>
                <h3>HISTORY</h3><hr />
                <ul className='history-list'>
                    {transactions.map((t) => (
                        <li key={t.id} className={t.amount > 0 ? 'plus' : 'minus'}> {t.text} <span>
                            {t.amount > 0 ? `+${t.amount}` : `${t.amount}`}</span></li>
                    ))}
                </ul>
            </div>

            <div className='new-transaction'>
                <h2>ADD NEW TRANSACTION</h2><hr />
                <div className='new'>
                    <label htmlFor="">Text</label><br />
                    <input type="text" placeholder='Enter your text...' value={expense} onChange={addExpense} />
                </div>
                <div className='new'>
                    <label htmlFor="">Amount</label><br />
                    <input type="text" placeholder='Enter amount...' value={amount} onChange={addAmount} />
                </div>
                <button className='btn' onClick={handleTransaction}>Add Transaction</button>
                <div className='beginning'>
                    <button className='reset' onClick={handleReset}>Reset</button>
                </div>


            </div>


        </div>
    )
}

export default Expense
