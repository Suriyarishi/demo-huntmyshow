// Fictional credits, audience reactions and concept art for the five prototype films.
import orbit from '../../assets/lineup/scene-0.webp'
import satellite from '../../assets/lineup/scene-1.webp'
import ferry from '../../assets/lineup/scene-2.webp'
import letters from '../../assets/lineup/scene-3.webp'
import palace from '../../assets/lineup/scene-4.webp'
import plans from '../../assets/lineup/scene-5.webp'
import tents from '../../assets/lineup/scene-6.webp'
import radio from '../../assets/lineup/scene-7.webp'
import wedding from '../../assets/lineup/scene-8.webp'
import garland from '../../assets/lineup/scene-9.webp'

export const people = ['Nila Dev','Ashwin Raj','Maya Das','Ravi Sekar','Bala Roy','Isha Arun','Aman Iyer','Vani Rao',
  'Sindhu Ravi','Abhay Sen','Navin Jose','Meera Lal','Ishan Ram','Vijay Nair','Leela Prem','Manu Dev']
export interface Press {
  scenes:string[]
  cast:number[]
  roles:string[]
  crew:number[]
  votes?:string
  reviews?:[string,number,string][]
}
export const press: Record<string,Press> = {
  'mv-solstice':{
    scenes:[orbit,satellite],cast:[0,6,4,2],roles:['Tara','Adil','Dr. Mohan','Leena'],crew:[8,13,12],votes:'18.6K',
    reviews:[['Anika',9,'The moment the radio cuts out, the whole theatre goes silent. I could hear my own heartbeat.'],
      ['Karthik',8,'I went for the space shots. I stayed for the call between Tara and her dad.'],
      ['Sara',10,'The Ghats during the eclipse deserve the biggest screen you can find.']]
  },
  'mv-monsoon':{
    scenes:[ferry,letters],cast:[1,2,7,10],roles:['Dev','Mira','Latha','Anoop'],crew:[11,8,15],votes:'12.4K',
    reviews:[['Kavya',9,'A single postcard made me miss a place I have never been to.'],
      ['Nivin',8,'A slow first half, but I loved the way the same ferry ride changes each year.']]
  },
  'mv-deccan':{
    scenes:[palace,plans],cast:[3,11,10,4],roles:['Farid','Inaya','Kabir','Joshi'],crew:[9,14,12],votes:'9.7K',
    reviews:[['Rahul',8,'Keep an eye on the people in the courtyard. Half the clues are right there.'],
      ['Ira',9,'That chase in the vault is incredible. I barely touched my popcorn.']]
  },
  'mv-meridian':{scenes:[tents,radio],cast:[6,0,7,1],roles:['Kiran','Priya','Dr. Bose','Sam'],crew:[13,9,15]},
  'mv-veranda':{scenes:[wedding,garland],cast:[5,10,7,4],roles:['Diya','Ashok','Mala','Suresh'],crew:[14,11,12]}
}
