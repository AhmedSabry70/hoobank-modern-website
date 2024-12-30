import { stats } from '../constants'

const Stats = () =>  (
    <div className='flexCenter flex-row flex-wrap sm:mb-20 mb-6'>
      {stats.map(stat=>(
        <div key={stat.id} className="flex-1 flex flex-row justify-start items-center m-3">
          <h4 className='font-poppins font-semibold xs:test-10 text-3xl xs:leading-[53px] leading-[43px] text-white'>{stat.value}</h4>
          <p className="font-poppins font-normal xs:text-lg text-sm xs:leading-6 leading-5 text-gradient uppercase ml-3">{stat.title}</p>
        </div>
      ))}
    </div>
  )


export default Stats