import Image from "next/image";
import Link from "next/link";
import React from "react";

const RecipesComponent = ({ recipes }) => {
  return (
    <section className="recipes-page">
      <div className="recipes-header">
        <div>
          <p className="section-label">Fresh recipes</p>
          <h1>Discover delicious meals in card view</h1>
          <p className="section-description">
            Browse a curated list of recipes with quick details and fast access
            to full recipe pages.
          </p>
        </div>
      </div>

      <div className="recipe-grid">
        {recipes?.map((recipe) => (
          <article key={recipe.id} className="recipe-card">
            <div className="recipe-image-wrap">
              <Image
                className="recipe-image"
                src={recipe.image}
                alt={recipe.name}
                width={420}
                height={280}
                priority={false}
              />
            </div>

            <div className="recipe-card-content">
              <h2 className="recipe-card-title">{recipe.name}</h2>
              <p className="recipe-card-meta">
                Prep time: {recipe.preparationTime || "N/A"} • Servings:{" "}
                {recipe.servings || "N/A"}
              </p>
              <p className="recipe-card-description">{recipe.description}</p>
              <Link className="recipe-button" href={`/recipes/${recipe.id}`}>
                See Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default RecipesComponent;
