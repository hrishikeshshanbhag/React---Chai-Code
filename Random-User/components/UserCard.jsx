import React from "react";

const UserCard = ({
  image,
  firstName,
  lastName,
  title,
  gender,
  email,
  phone,
  city,
  state,
  country,
  age,
  nationality,
}) => {
  return (
    <div className='user-card'>
      <div className='user-card__header'>
        <img
          src={image}
          alt={`${firstName} ${lastName}`}
          className='user-card__avatar'
        />

        <div className='user-card__info'>
          <h2 className='user-card__name'>
            {title} {firstName} {lastName}
          </h2>

          <span className='user-card__gender'>
            {gender.charAt(0).toUpperCase() + gender.slice(1)}
          </span>
        </div>
      </div>

      <div className='user-card__body'>
        <div className='user-card__row'>
          <span>Email</span>
          <p>{email}</p>
        </div>

        <div className='user-card__row'>
          <span>Phone</span>
          <p>{phone}</p>
        </div>

        <div className='user-card__row'>
          <span>Location</span>
          <p>
            {city}, {state}, {country}
          </p>
        </div>

        <div className='user-card__footer'>
          <div className='user-card__badge'>
            <strong>Age</strong>
            <p>{age}</p>
          </div>

          <div className='user-card__badge'>
            <strong>Nationality</strong>
            <p>{nationality}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
