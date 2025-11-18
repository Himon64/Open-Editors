import React from "react";

export default function ServiceDetailPage({ params }) {
  const data = [
    {
      _id: "s1a2b3c4d5e6f7g8h9i0",
      service_name: "EcoClean",
      service_image: "/imag-1.jpg",
      service_description:
        "EcoClean provides eco-friendly home cleaning services using natural products.",
    },
    {
      _id: "s2b3c4d5e6f7g8h9i1j0",
      service_name: "QuickFix Plumbing",
      service_image: "/imag-2.jpg",
      service_description:
        "QuickFix Plumbing offers fast and reliable plumbing solutions for residential needs.",
    },
    {
      _id: "s3c4d5e6f7g8h9i2j1k0",
      service_name: "GreenGardening",
      service_image: "/imag-3.jpg",
      service_description:
        "GreenGardening creates and maintains beautiful gardens with sustainable methods.",
    },
  ];
  const id = params?.id;
  console.log(id)
  const singleData = data.find((d) => d._id == id);
  if(singleData){
     return (
    <div>
      <h1 className="text-center py-3">ServiceDetailPage</h1>
      <div className="flex ">
        <div className="flex-1 max-w-[400px] place-content-center">
          <p>ID: {id}</p>
          <p>{singleData.service_name}</p>
          <p className="font-semibold py-4">EcoClean</p>
          <p className="font-semibold py-4">Description</p>
          <p>{singleData.service_description}</p>
        </div>
       <div className="flex-1 max-w-[800px]">
         <img src={singleData.service_image} alt="" />
       </div>
      </div>
    </div>
  );
  }
  else{
    return(
      <>
      <p>NOT FOUND SERVICE</p>
      </>
    )
  }
 
}
