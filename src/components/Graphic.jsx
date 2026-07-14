import { Pie, PieChart, Cell, Tooltip, ResponsiveContainer } from "recharts";

function Graphic({ calcule }) {
  const resultGraphic = [
    {
      name: "Body Fat",
      value: calcule,
      color: "#ff4d4d",
    },
    {
      name: "Lean Mass",
      value: 100 - calcule,
      color: "#2289ff",
    },
  ];

  return (
    <>
      {calcule ? (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={resultGraphic}
              nameKey="name"
              dataKey="value"
              innerRadius={30}
              outerRadius={90}
              labelLine={false}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(1)}%`
              }
            >
              {resultGraphic.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value.toFixed(1)} %`} />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <p>Waiting</p>
      )}
    </>
  );
}

export default Graphic;
