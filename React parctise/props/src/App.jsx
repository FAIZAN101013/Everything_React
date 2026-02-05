import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
    return (
        <>
            <Section1 />
            <Section2 />
        </>


    )
}

export default App




// import React from 'react'
// import './App.css'
// import Card from './components/Card'
// import ProductCard from './components/ProductCard.jsx'

// // const jobs = [
// //   {
// //     name: "Amazon",
// //     time: "5 days ago",
// //     job: "Senior UI/UX Designer",
// //     tag: ["Full Time", "Senior Level", "Remote"],
// //     src: "https://i.pinimg.com/736x/74/88/6b/74886b52f5219b5fb45546c95e23202c.jpg",
// //     points: [
// //       "Design intuitive and user-friendly web & mobile interfaces",
// //       "Collaborate with product managers and developers",
// //       "Create wireframes, prototypes, and design systems",
// //       "Conduct user research and usability testing"
// //     ],
// //     salary: ["₹15 Lakh PA", "Pune, India"]
// //   },
// //   {
// //     name: "Google",
// //     time: "2 days ago",
// //     job: "Frontend React Developer",
// //     tag: ["Full Time", "Mid Level", "Remote"],
// //     src: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTEhIVFRUVFxcZGBUVFxUXFRUWFxUXFhcVFRUYHSggGBolGxgVITEhJSkrLi4uFx8zODMsQygtLisBCgoKDg0OGhAQGjUjHyUzLS0vKzAuLjA3LS0vLzcvLi0uLS03LS0yLTUtLi0vLTUyLy4tKzItLjIwLzIvLSsrLf/AABEIAOEA4QMBIgACEQEDEQH/xAAbAAEBAAIDAQAAAAAAAAAAAAAAAQIHBAUGA//EAEMQAAECAwQHBgQCBwgDAQAAAAEAAhESIQMxQWEEIjJRcYGhBUJikdHwBhOxwRRSB1NykpOy4hUjM2SCotLhQ8LxF//EABsBAQACAwEBAAAAAAAAAAAAAAAFBgECBAMH/8QAMREAAgECBAIHCAMBAAAAAAAAAAECAwQFESExElETIkFSYaHRBjJxgZGx4fAUFcFC/9oADAMBAAIRAxEAPwDdTnTUHVA6AlN/qjgBs3+aAAiJv9wogIwS347klrNhfmjDHa9EiYw7v24oCv1rsN6F0RLjdlRR9Nn1VIEIi/3GiANdLQ9FGtlqVWAHav8AJRpjR13kgDmzVFyrjNQdVHEiguVeIbPqgAdAS43ZVRmrfjuQAQidr74URldrlggIG1mwvzR4mu6pExh3ftxR5hs+qArnTCUX+iNdLQ9EcABEX+8EYAauv8kBGNlqeFELYmbD0RhjtXeSEkGAu9xqgK4zXYb0mpLjdkj6bPqkBCPe+/BAGGW/HcoGwM2Hqqyu16KAkmBu9wqgDmzVHVVzpqDqo8w2bvNVwAq2/wA0Aa6AlN/qowS39FWgERN/vBRhjteiAFtZsL81X612G9Qkxh3ftxR9NnnigJ8g5Ip8x3sIgMg2Wt6Sx1vdEbHvXZoYxps9M0BSZ8oJN3eUUf4eiUh4usUAGpnFSWGtzhxVZ4+UVBGNdnpDBAC2et2CpdNRR0e7dlvVdDu35IAHS6qBslb0bDvX5qM8V2aASx1ucOCp18oKGMabPSGKr/BzggE3d5RQGSl8UpDxdYozxdUBJZdb3VUtmrcoIxrd0yR0e7dkgKXTUuxQOhq+6o6Hdvy3IIQrtdckAAkzipL3ucEZ4uUUrHw9IICkT5QSaOr14KP8POCphCm11zQAOlpfioGy1vVbDvX57lGx712aASza3uipM9LoKGMaXdM1X+HogE3d5R4oNTOKUh4usUZ4+UUBfxGSJBmSqAwmmpck0NXrxVcQdm/KiAiEDf7hVAISZxSXvc4KMptdapAxj3ekOCAu3lBSaOryjwVfXZ5wohIhAbXWONUBJpKX4qyy1vRhA2r860UaCNq7zQFlm1rv+kmnpco4E1bd5dFXkHZvyogJNDV5R4q7GcV1HafxJo9gCHOntB3WQc4HM3DmV5bTvji2MRZsawb3Re7lcB5FeE7inDRs7rfDbivrGOnN6GwJe9zgks9blqPSe39KftaRacGmQeTILhP0l5ve88XOP1K8neR7EScPZ6o/eml8m/Q3TNHVhDPgk0tL1pVmkPFz3Dg4j6Fcuw7b0lmzpFpzcXjyfELCvF2oS9nqn/M19MvU2/LJW/BJY63Tgtc6D8caQ3/Eay1Geq7zFOi9L2b8X6PakAuNkT3X0bycKecF7wuKcu0j6+FXNHVxzXNa/k9DGfKCk3d5RVcY7HSiREId7rHivYjhGTOKSw1unFGU2uUaqAGMTs9MqICyz1uwUmmpcjwTs3ZUqq4g7N+VEBJpdXrxVhJW+KNIAgb/AHCqjKbXWqAsve5w4Jt5QUIMY93pDgq+uzzhRAPw+aLGR2fmiAyc2Wo6oGxE2Poo1stShbExF3ogDTPfhuSasuF2arzNck1JcbkAdqXY70LYCbG/KqM1b8VA2Bmw9UBWtmqeFFA6ahR4mqFw+1+1GWTN7jc3f6BaVKkacXKTySNoQlOSjFamfaHaDLBsXmmA7xO4DFeG7Y+ILW1i1pNmz8oOsR4nD6CnFfLTrd9o4ueYnoBuAwC4No1V+viUqzyjpH7llscPp0spT1l9jhPavi4LlWjVx3ha05E7BnxUVKi6Ee6CIiyAiIsA7fsT4it9GMGOmZjZuq3/AEm9vKmRWw+xO27HSWlzDB4q6zdtNzzGYWpV2Xw/oVta2zfkEtc2ptBdZjed/wCzj5rpoV5xfDuiIxLDaFWDqPqtdvr+5m3Gie/DcoHRMuHWikpcBAxIFTdE74LIuiJRf6KUKWRzpaDjVVzZajqjXS0KjWy1KAobMJj7go0z0OG5C2JiLlXma5ASasuF2artS7Hek1JcbkZq34oDH8QckX0+cEQGDXF1HXISQYC5VzpqBA6Gr7qgDxLspLSbFRokvx3JL3sL0BWa21goDEym70zVdr3Yb0LoiXG7yQHx03SRZNLsPqdwXi9MtXWji5158gNwyXadsaRM6UHVb1OJ+y61zFTMWxHpqvRxfVj5vn6E3Y0VTjxPdnBexca0Yuxexce0YuKnUJaEzrLRi4lo1dzY6E+0cGMbFx8hmTgF6nsz4TsrKDrYC1du7g/097n5Kas6NStrHbmbVsQpW662/JGvdF0C1tT/AHVm9+bWkgcTcF2lj8H6Y7/xhv7T2fYlbOZZywIADRcBgN0FXCeow3qajZxS1ZFVMfrP3IpL6+hrB/wdpYus2u4Pb/7QXW6b2Vb2P+LZPaN5EW/vCnVbiLptX3RA6Whqsuzh2MU8frp9eKa+a9TSKLZvbXwhYWoLgBZP/MwUJ8TLjygc14+z+FNJNt8otgL/AJtTZy/mBxPhv+q5Z284vmTVti1vWi23wtbp/wCc/ucHsbsm00m0+XZjNzjssG857hito9k9ms0dgsrMU7zjtOOLnFOyezLOxsxZ2QgBUk3vP5nHeudNSXG5dtCgqaze5W8SxKV1LhjpBbLn4v8AdA/V2UIgIi/1Rpkvx3KBsNbD1XQRZWCarlGkuobkc2ao4KudNQICEwMBcq8S7KB0ur7qo0SVOO5AWWk2KM1trBSXvYX50Vdr3Yb0Bl8pvsovn+HO8IgMnQGzflVBCFdrrlRJZa3pLHW6cEBGV2utEiYw7vSHFWM+UOaTd3lFAR9NnnCq+HaFsGWZcNo0G+J9lcjYzjyXTduP1mjKY8/fVR+KXP8AHtZzW+y+L/cz2t4cdRI6gtWJavrBIL50pE4mcdzFhZ6I57g1oiT7iclyi1d52Lo0jfmEVddk3/v0UnhlvK6rqHZu/gaVrjooZ9vYcjs3QGWLIN2sTiTh/wBBcpldvlGiSx1ucOCbeUPuvoEIRhFRiskiClJyectyVjDu9IcUfTZ6VVm7vKKRkpfFbGodCFL+uaNAO1fnRJZdbpxSWatyAjCTtXZ0qhjGmz0zqrNPS7FJoavXigD6bPOFUgIR73WPBISZx5JL3ucEAZXa5RooCYwOz0yqrCfKHNJo6vXggI8kbN2VaqugNm/KqTSUvxSWWt6ANhCt/XKijK7XWiss2t04JGel0EBCTGHd6Q4qvpsc4VSbu8opsZx5IDGZ+fkiy/EZdUQEbHvXZoQY02emaB01ChdDV91QFd4eiUh4useKESXYpL3uaAM8fKNV53tJ8bR3GHlReiGvfSC8xpG279o/VVr2mm1RhHm/svydtkus2fNERUwkjKys5nAbyAvT2bYUddcF0PZTI2reZ8gV34dPQq5+zNJKjOp2t5fRfkjb2XWSBjGmz0hjRV3g5wopNDV5eap1LqxVlOIUh4useK+draStc5wiQCQDjARhFfSXvc18NM1rO0O5jv5Ssrcw9jx4+P8A/Lxy+bT+RD8f7tHhwtf6F4kIrP8A11t3fNle/n1+95I9uf0gDDRocLX+hQfpA/y1d/za/wAi8Son9bbd3zZn+dX73kj24/SBv0aPG1/oT/8AQP8AL03fNp/IvEItlhtt3fN+pt/Nr97yR7c/pA3aNDha/wBCH9IP+Wrv+bX+ReIUW39Zbd3zfqbK8rd7yR7my+PxEB2jUJESbSMB+4vatB712a0g64rdmj2k7WxxaD0UTilrTocLprLPP/Dvs686nFxPkZmMaXdM1XeHpRQul1fdVSJKisVEncKQ8XWPFGePlGqS97n5INe+kEBYsy8lVPw43ogI4g0bf5ICAIG9HtlqEDYiY3+iAjBLteqQrHD3gjDNfgk1ZcLkBX62z6LzFuNZw8R+q9O/Vux3rznaDYWjszHzEfuqz7TQbowlyeX1X4O2yfWaOOiIqaSRy+yz/et5/Qr0DzNs+i8xo9pK5rtxHlivTuEtRirp7NVE6E4dqef1X4I29j10wHCEMfeKM1dr1QNiJsb/ACRmtfgrIcRADGOHvBfHtCtm8i4Md/KV9g6suFy+OniFm8NrFjszcVmO6MS2ZpkIuUOzLf8AUW38K0/4p/Zlv+otv4Vp/wAVcukjzKpwvkcVRcv+zbf9RbfwrT0T+zLf9RbfwrT0WekhzNlGXI4iLl/2Zb/qLb+Faei4rmkEgiBFCDeCMCFvGUXszOTW5FFVF6GyI64rdlgNRrReGt6BaZ0SxntGM/O9rf3nAfdbqe2WoUDjUvcXx/wlMOXvP4BpAEDeowS7Xqq1sRMb/RRhmvUESYIMY4fbgq/W2fRQurLhcq/VuxQGPyneyinzzkiAya2Wp6IWx1hd6I0k7V3khJBgLvcaoCuM12G9JqS43ZI+mz0qkBCPe+/BAG6l+O5dL23ZQcHYOH0/+hd0yu11ouF2pZFzCPy1HLPgo3FrZ17ScVutV8j2t58FRM6CKsVjFQuXzrImM0ZRXfdj6UC2t7aZwwPvcvOF6thphs3BwrvG8YhSuE3Tta6k/dej/fA5bnhnHI9eWxM2F+dFXa92G9fDRdKFo0Fh1T03g7ivu+mzzhVfQYyUkmtiLE1JcbskaZb+iECEe99+CMrtdaLIIGw1jd6o5s1R1RpJMDd7xRxI2bvNAVzpqDjVA6Alx6VRwA2b/Oi+dvbMYw2lo4NlESSYQhdTyQw3lqzgfEHaX4Wwe+ImOqwb3mMOQqeS1LFdt8Sdtu0q1mqGNiGN3DFxzPoF1Cs2HUehhru9/Qr93cqtPTZbBCiKUTOdM734J0afS2EilmC88hBv+4g8ltBrZanovLfo97NDbF1q8VtTSNNRsQDzJd0XqWknau8lVcTrdJXeWy0/fmT1lDhpLPt1BbNrC70VcZqDDeo4kGAu9xqq8Q2elVHnWJqS43ZI3Uvx3JAQj3vvwRldrlGiAy/EDNEkb7KIDEumpck0NXrxR0O7fkghCu11yQEAkzikve5wRni6pWPh6QQFOvlBJo6vKPBR/g5wVMIU2uscUB5rtbRflvhgaj7jl6Lr3PXrNN0UWjC1xg69pOB9F4/SWlri1wgReFSMTw3oK3FFdWW3h4eh2K46upHvXHtLRY2louLa2i8aNA4Li5OXofar7F0zDQ7TTc4Z+q9Z2P8AEFja0Blee46h/wBJudyrkte2r1w7VysVjOdJcK25ELPEZUpc1yNySw1ucEInrdBap0L4k0myo21Jb+V+uOFajkV2tj8e2w2rKzP7MzfuVLqqme0Mat372a/fA2EXTavuiB0tL1r+0+PbXu2NmDvJcfoQuq074q0q1obWUbrMS/7trqtlNMzPGbZe7m/l6mw+1O2rHRa2jwXQpZtq88sOJgFrr4g+ILTSna2qwHVswacXHvH6LqCYmJqTecTxRdtvwp5kVcYlUr6bR5eoREU1SqHPGQXN7G7OdpFs2zGNXH8rBtH7cSFxGtJIABJJgAKkk3ADetn/AAn2H+Gs4vGu+BecBuYDuH15La6vFRp6bvb1JCzoOtPwW53Njo4la1gla0BoG4AUHkvoXTUuUfHu3Zb1XQ7t+SrBYxNLq+6qASVviq2EK39clGeLqgEve5wVOvlBQxj4ekFX+DnBAT8Pmix180QGZbLW9JY63Tgo0EbV3mhBJiLvcaICgz5QUm7vKKrzHZ9EiIQ7334oAdTOKSw1ucOKMptcsVADGJ2fthRAUNnrdgus7Y7NFuNWAtGihwI/K71wXZPEdm7yVcQaNv8AJedWlCrFwms0DWulNcxxa4EOF4OC4Vq9bG7W7Js7dsH6rxc8VIyO8ZfReC7a7IttHP8AeN1cHirTzwOR6qGlYOk9NURF7GcFn2HV2jlxnuX0eV8SuulDIrlaeZERF7nKRERbIyioiLspSPSLCrWkkAAkmgAqSTgBiVy+zOzLW3dLZMjvcaNb+07DhetifDvwwzRoPOvaYvIo3eGNw43/AEXcrlQXiSdnZ1K700XM4fwf8LfL/vrb/F7rbxZg/wDt9F6maOr14I+uz6KkiEBte41XFUqSqS4pFno0Y0ocMSF0lL8VS2Wt6NIG1f5qNBG1d5rzPUobNre6KAz0ugjgSYi73gq8x2fRASbu8o8VTqZx+yREId778UZTa5YoCfiMkWfzG+wiAwa6ah6IXQMou9VXumoEDoCU3+qAOEt2O9JaTY35KMEt+O5JazYXoCt178NygdEy4XZ0VfrXYIXREuN3kgI50tB1Vc2Wo6ox0tD0Ua2WpuQFa2apWO3FrgCN2/IxwVc2YxFyrzNQIDzHavwbY2jj8omydlVn7uHIheY7Q+DtKs7mi0G9hr+6YHyitnB0BLjd5ozVvx3LR04kdXwu3q65ZPw9NjS2kaK9m2x7P2mlv1C+MVu6XvYL42uhWb6/LYeLW+i16LxI6WA92p5fk0vFZ2Fi55gxrnHc0EnotyDQ7K5tkwHfI0fZcizIYIfRFTEcB51PL8mq9E+FNKfX5Ug32hl/27XReo7K+BbJontnm0P5Rqs54nzC9WxstShbEzYei9EsjvoYTb09WuJ+PofPRbBoaGNaGNbcGgADkvpNWXC7NV5muw3pNSXG5ZJJLLREcZLsd6pbATY9Kowy347lA2Bmw9UMla2ap4UUa6ah6I9s1Qq501AgIXQ1Rd6quEt3VGugJTf6qMEt/RAWWk2N+SN178NyhbWbC9V+tdhvQGX4cZovn8g5IgMnACrb/NAARE3qBstb0LY63uiAMM216JExhh9uKpM91IJN3eUUBH6uz6qkCERf7jRBqX1ipLDW5+aArBHa9FGmNDchbPW7BUumogI4woLlXiGz6oHS6qgbJW9AUAQib/cKKM1trlgksdbn5KnXyggIDWGHvFHmXZ9VZu7yigMl9YoA4ACIvRoBq6/yUDZdb3VC2aqAMMdq7yQkgwF3uNVS6el2KB0NX3VAH6uz6pAQjj9+CgEmcUl73NAVmtteigMTA3e4VQifKCs0dX3RAR5hRt3mq4AVbf5oHS0vxUDZa3oCtAIib1GGO16IWza3uipM9BSCAhJjDD7cVX6uzzxSbu8o8UGpfWKAx+a72EWf4gbkQGLY967NDGNNnpmrNNS5JoavXigD/D0SkPF1ikJM4pL3ucEAZ4+UVBGNdnpDBXbygk0dXlHggI+Pduy3quh3b8kmkpfikstb0AbDvX5qM8V2ass2tck09LkBDGNNnpDFV/h5wSaGryjxTYzigFIeLrFGeLqkve5wSE9boICCMa3dMkdHu3ZKzTavXgk0tL0AdDu35bkEIV2uuSSyVvwSWOt04ICM8XKKVj4ekFYz5QUm7vKKAP8ADzgqYQptdc0jJnFJYa3TigDYd6/Pco2PeuzVlnrdgk81LkBDGNLumar/AA9Eml1evFISVvigFIeLrFGePlFJe9zhwTbyggMoMyRY/h8+iIDHR7+SWu15IiAz0nBUbHJEQGOi4rFm3zP3REA0m/ks7fZVRALDZ8189Gv5IiAO2+YWWlYc0RAZO2OSmjXFEQGFlteaaReiID6aTdzSz2PNEQGGjYrHv80RAZaTgs7TY8kRANGu5r5aPfyREBbba8lnpNwREBW7HIrHRceSIgPuiIgP/9k=",
// //     points: [
// //       "Build reusable React components",
// //       "Optimize UI performance",
// //       "Work closely with designers",
// //       "Maintain clean code practices"
// //     ],
// //     salary: ["₹18 Lakh PA", "Bangalore, India"],

// //   }, {
// //     name: "Microsoft",
// //     time: "1 day ago",
// //     job: "Backend Node.js ",
// //     tag: ["Full Time", "Junior Level", "Onsite"],
// //     src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXKXJH1bX5mYI6p2k1b1p3bJQZV0rY0lY4TA&usqp=CAU",
// //     points: [
// //       "Develop and maintain server-side logic",
// //       "Integrate with databases and third-party services",
// //       "Ensure security and data protection",
// //       "Collaborate with frontend developers"
// //     ],
// //     salary: ["₹12 Lakh PA", "Hyderabad, India"]
// //   },
// //   {
// //     name: "Facebook",
// //     time: "3 days ago",
// //     job: "Full Stack Developer",
// //     tag: ["Contract", "Mid Level", "Remote"],
// //     src: "https://www.logo.wine/a/logo/Facebook/Facebook-Logo.wine.svg",
// //     points: [
// //       "Design and implement full-stack web applications",
// //       "Work with RESTful APIs and databases",
// //       "Optimize applications for maximum speed",
// //       "Collaborate with cross-functional teams"
// //     ],
// //     salary: ["₹20 Lakh PA", "Remote"]
// //   }
// // ];

// const productCard = [
//   {
//     tag: "Trending",
//     name: "Nike Running Shoes",
//     price: "$59.99",
//     image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS6zD6XlcytRsUAJpP9djyTt6Qpvy8QqVLUJDMW07QqgmM4WU04mGNo119XEair_BtGN1HzDsQzmCpvb3SSZVn0x0Fr8Poskn2JnHa3iBBYzqQnntd4RZtwsA",
//     description: "Experience the ultimate comfort and performance with Nike Running Shoes. "
//   },
//   {
//     tag: "New Arrival",
//     name: "Apple iPhone 13",
//     price: "$799.99",
//     image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-13-pro-max-silver-select?wid=940&hei=1112&fmt=png-alpha&.v=1645552346275",
//     description: "Discover the power of the Apple iPhone 13 with its advanced features and sleek design."
//   }
// ]
// const App = () => {
//   return (
//     <>
//       {/* <div className="parent">
//         {jobs.map((job, index) => (
//           <Card key={index} name={job.name} time={job.time} job={job.job} tag={job.tag} points={job.points} salary={job.salary} image={job.src} />

//         ))}
//       </div> */}
//       <div className="parent">
//         {productCard.map((product, index) => (
//           <ProductCard key={index} tag={product.tag} name={product.name} price={product.price} image={product.image} description={product.description} />
//         ))}
//       </div>



//     </>
//   )
// }

// export default App















// import React from 'react'
// import './App.css'
// import Card from './components/card.jsx'

// function App() {


//   return (
//     <>
//       <div>
//         <div className="cardContainer">
//           <Card name="Faizan Patel" info="I'm a web developer. I love to create web applications using the latest technologies." image="src\assets\Faizan.jpg" />
//           <Card name="Ali Khan" info="I'm a web developer. I love to create web applications using the latest technologies." image="src\assets\Ali.jpg" />
//         </div>
//       </div>


//     </>
//   )
// }

// export default App


