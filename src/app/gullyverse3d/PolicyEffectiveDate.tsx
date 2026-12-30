// Set once for this policy version; never substitute the current build date.
export default function PolicyEffectiveDate() {
  const date = process.env.GULLYVERSE3D_POLICY_PUBLICATION_DATE;
  if (!date) {
    return <p className="notice">Effective on the date this version is first published.</p>;
  }

  const publication = new Date(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(publication.getTime()) || publication.toISOString().slice(0, 10) !== date) {
    throw new Error("GULLYVERSE3D_POLICY_PUBLICATION_DATE must be a valid YYYY-MM-DD date.");
  }

  return (
    <p className="notice">
      Effective date: <time dateTime={date}>{publication.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</time>
    </p>
  );
}
