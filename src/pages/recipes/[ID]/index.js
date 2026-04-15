import RecipeDetails from '@/components/RecipeDetails';
import { useRouter } from 'next/router';
import React from 'react';

const index = ({recipe}) => {
   
    return (
        <div>
            <RecipeDetails {...recipe}/>
        </div>
    );
};

export default index;
export async function getStaticPaths() {
    return{
      paths:[
       
      ],
      fallback:'blocking'
    }
}
export async function getStaticProps(context) {
const {params} = context;
const res = await fetch(`https://dummyjson.com/recipes/${params.ID}`)
const data = await res.json()
return{
    props:{
        recipe:data,
       
    }, revalidate:5
}
    
}