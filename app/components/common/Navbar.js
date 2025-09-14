"use client"; // Add this directive to mark as Client Component

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from "../styles/Navbar.module.css";
import Product from '../Product';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false); // State for mobile menu toggle
    const [productData, setProductData] = useState([]);
    const [searchText, setSearchText] = useState([]);
    const [searchedData, setSearchedData] = useState([]);


    const fetchData = async () => {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
            if (!response.ok) throw Error("Invalid data fetching");
            const data = await response.json()
            setProductData(data);
            setSearchedData(data);
        }
        catch (error) {
            console.error("Data is not fetching correctly", error)
        }

    }
    // console.log("dsahda", productData)
    useEffect(() => {
        fetchData();
    }, [])

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };



    return (
        <>
            <nav className={styles.navbar}>
                <div className={styles.logo}>
                    <Link href="/">MyApp</Link>
                </div>

                <div>
                    <input type='text' placeholder='search product'
                        style={{ border: "2px solid white", borderRadius: '10px 0px 0px 10px', padding: "10px" }}
                        value={searchText}
                        onChange={(e) => {
                            setSearchText(e?.target?.value)
                            /// logic search
                            const seacrhData = productData?.filter((res) => {
                                return res.title.toLowerCase().includes(e?.target?.value?.toLowerCase());
                            })
                            setSearchedData(seacrhData);
                            setSearchedData(seacrhData);
                        }
                        }

                    />
                    <span className='relative right-6 cursor-pointer' onClick={() => {
                        setSearchText(" ")
                        setSearchedData(productData);

                    }}>X</span>
                    <button className='p-1 bg-[red] p-[12px] border border-2-red rounded-md '
                        onClick={() => {
                            console.log("sfsjkfhs", searchText)
                            /// logic search
                            const seacrhData = productData?.filter((res) => {
                                return res?.title?.toLowerCase()?.includes(searchText?.toLowerCase());
                            })
                            setSearchedData(seacrhData);
                        }}
                    >
                        Search
                    </button>
                </div>

                <div className={styles.menuToggle} onClick={toggleMenu}>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </div>
                <ul className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/about">About</Link>
                    </li>
                    <li>
                        <Link href="/services">Services</Link>
                    </li>
                    <li>
                        <Link href="/contact">Contact</Link>
                    </li>
                </ul>
            </nav>
           
           <Product searchedData={searchedData}/>

        </>
    );
};

export default Navbar;