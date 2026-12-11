"use client";

import { useState } from "react";
import cn from "classnames";
import { TRACKS } from "@/data/tracks";
import styles from "./Filter.module.css";

type FilterType = "author" | "year" | "genre" | null;

const ORDER_OPTIONS = ["По умолчанию", "По возрастанию", "По убыванию"];

export default function Filter() {
  const [activeFilter, setActiveFilter] = useState<FilterType>(null);

  const handleFilterClick = (filterName: FilterType) => {
    setActiveFilter((prev) => (prev === filterName ? null : filterName));
  };

  const authors = Array.from(new Set(TRACKS.map((track) => track.author)));
  const genres = Array.from(new Set(TRACKS.map((track) => track.genre)));

  return (
    <div className={styles.centerblock__filter}>
      <div className={styles.filter__title}>Искать по:</div>

      <div className={styles.filter__wrapper}>
        <button
          type="button"
          onClick={() => handleFilterClick("author")}
          className={cn(styles.filter__button, {
            [styles.active]: activeFilter === "author",
          })}
        >
          исполнителю
        </button>

        {activeFilter === "author" && (
          <div className={styles.filter__popup}>
            <ul className={styles.filter__list}>
              {authors.map((author) => (
                <li key={author} className={styles.filter__item}>
                  {author}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className={styles.filter__wrapper}>
        <button
          type="button"
          onClick={() => handleFilterClick("year")}
          className={cn(styles.filter__button, {
            [styles.active]: activeFilter === "year",
          })}
        >
          году выпуска
        </button>

        {activeFilter === "year" && (
          <div className={styles.filter__popup}>
            <ul className={styles.filter__list}>
              {ORDER_OPTIONS.map((option) => (
                <li key={option} className={styles.filter__item}>
                  {option}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Фильтр: Жанр */}
      <div className={styles.filter__wrapper}>
        <button
          type="button"
          onClick={() => handleFilterClick("genre")}
          className={cn(styles.filter__button, {
            [styles.active]: activeFilter === "genre",
          })}
        >
          жанру
        </button>

        {activeFilter === "genre" && (
          <div className={styles.filter__popup}>
            <ul className={styles.filter__list}>
              {genres.map((genre) => (
                <li key={genre} className={styles.filter__item}>
                  {genre}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
