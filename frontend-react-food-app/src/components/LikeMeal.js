import React, { useContext, useState } from "react";
import UserContext from "../users/UserContext";
import likedImg from "./img/liked.png";
import likeImg from "./img/like.png";

export default function LikeMeal({ mealId }) {
  const { currentUser, setMealLike } = useContext(UserContext);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  if (!currentUser) return null;

  const liked = currentUser.likes.includes(mealId);
  async function toggle() {
    setPending(true);
    setError(false);
    try {
      await setMealLike(mealId, !liked);
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="LikeMeal">
      <button type="button" className="btn btn-outline-success"
        aria-label="Like this meal" aria-pressed={liked} disabled={pending}
        onClick={toggle}>
        <img src={liked ? likedImg : likeImg} alt="" /> {pending ? "Saving…" : liked ? "Liked" : "Like"}
      </button>
      {error && <div role="alert">Couldn’t save your change. Please try again.</div>}
    </div>
  );
}
