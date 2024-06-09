import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IGroup } from "@/interfaces/data/group";
import { useNavigate } from "react-router-dom";

export function GroupList(props: { groups: IGroup[] }) {
  const navigate = useNavigate();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {
        props.groups.map(({ id, descricao, alias, img }) => {
          return (
            <Card
              key={id}
              className="flex flex-row items-center p-4 border-none shadow-none cursor-pointer hover:shadow-md"
              onClick={() => navigate(`/groups/${id}/products`)}
            >
              <img src={img} alt={alias} className="flex w-40 h-40 object-cover rounded-md" />
              <div className="flex flex-col w-full">
                <CardHeader>
                  <CardTitle>{ descricao }</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    { alias }
                  </CardDescription>
                </CardContent>
              </div>
            </Card>
          );
        })
      }
    </div>
  );
}
