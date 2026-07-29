export default function StudentCard({ fullName, studentNumber, qualification, photoUrl, likes, onLike }) {
  return (
    <article className="student-card">
      <div className="profilePicture">
        {photoUrl ? (
          <img src={photoUrl} alt={`${fullName} profile`} />
        ) : (
          <div>Profile picture</div>
        )}
      </div>

      <div className="cardInfo">
        <h2>{fullName}</h2>
        <p>
          <strong>Student Number:</strong> {studentNumber}
        </p>
        <p>
          <strong>Qualification:</strong> {qualification}
        </p>
      </div>

      <div >
        <button type="button" onClick={onLike}>
          Like Profile
        </button>
        <span>
          {likes} {likes === 1 ? 'Like' : 'Likes'}
        </span>
      </div>
    </article>
  )
}
