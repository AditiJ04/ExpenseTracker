import styled from "styled-components";
import { useState,useEffect } from "react";
import OverViewComponent from "./OverViewComponent";
import TransactionComponent from "./TransactionComponent";

const Container=styled.div`
      display:flex;
      flex-direction:column;
      align-items:center;
      margin:30px 0 10px;
      font-family:Montserrat;
`;
const HomeComponent=(props)=>{

    const [transactions,updateTransaction]=useState([]);
    const [expense,updateExpense]=useState(0);
    const [income,updateIncome]=useState(0);
    
    const addTransaction=(payload)=>{
        const transactionArray=[...transactions];
        transactionArray.push(payload);
        updateTransaction(transactionArray);
      //  console.log(transactionArray)
    };

    const calculateBalance=()=>{
      let exp=0;
      let inc=0;

      transactions.forEach((payload)=>{
        payload.type==="EXPENSE"
        ? (exp=exp+payload.amount):
        (inc=inc+payload.amount);
      });

      updateExpense(exp);
      updateIncome(inc);
    };

    useEffect(()=>calculateBalance(),[transactions]);
    return <Container>HomeComponent
    <OverViewComponent 
    addTransaction={addTransaction} 
    expense={expense}
    income={income}/>    
    <TransactionComponent transactions={transactions}/>
    </Container>;
}

export default HomeComponent;