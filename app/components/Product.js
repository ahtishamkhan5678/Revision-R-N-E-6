import React from 'react'

const Product=({searchedData})=> {
    return (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", margin: "20px", justifyContent: "center", maxWidth: "90rem" }}>
                {searchedData?.length === 0 ? <h1 className='m-4'>
                    Data Loading.....
                </h1> : (<>
                    {searchedData?.map((data, index) => (
                        <div key={index} className='card bg-white p-4 shadow-xl rounded-md h-40 w-100 gap-10 ' >
                            <h4 className='text-[#000]'>{data?.id}</h4>
                            <h1 className='text-[#000]'> {data?.title || "NA"}</h1>
                        </div>
                    ))}
                </>)}

            </div>
        </>
    )
}

export default Product;
