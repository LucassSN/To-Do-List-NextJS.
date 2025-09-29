import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import {useState} from 'react'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function Home() {
  const [inputTask, setInputTask] = useState("");

  const handleInputChange =(event) => {
    setInputTask(event.target.value);

  }

  const handleClick = () =>{
    console.log('Valor do input:', inputTask);
  }
  return (
    <>
      <Head>
        <title>To Do List</title>
      </Head>
      <div
        className={`${styles.page} `}
      >
       <h1>To Do List</h1>
       <input id="input" type="text" value={inputTask} onChange ={handleInputChange} placeholder="Digite a tarefa aqui"/>
       <button onClick={handleClick} >Insert</button>
      </div>
    </>
  );


}
