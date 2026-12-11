// Displays one user, pulling out the nested address, geo and company attributes
function UserRow({ user }) {
  const { id, name, username, email, address, phone, website, company } = user;
  const { street, suite, city, zipcode, geo } = address;

  return (
    <tr>
      <td>{id}</td>
      <td>{name}</td>
      <td>{username}</td>
      <td>
        <a href={`mailto:${email}`}>{email}</a>
      </td>
      <td>
        {street}, {suite}
        <br />
        {city} - {zipcode}
      </td>
      <td>
        {geo.lat}, {geo.lng}
      </td>
      <td>{phone}</td>
      <td>
        <a href={`https://${website}`} target="_blank" rel="noreferrer">
          {website}
        </a>
      </td>
      <td>
        <strong>{company.name}</strong>
        <br />
        <em>{company.catchPhrase}</em>
        <br />
        <small>{company.bs}</small>
      </td>
    </tr>
  );
}

export default UserRow;
