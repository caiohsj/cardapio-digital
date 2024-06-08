import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { IGroup } from "@/interfaces/group";

export function GroupList(props: { groups: IGroup[] }) {
  return (
    <div className="grid grid-cols-4 gap-6">
      {
        props.groups.map(({ descricao, alias, img }) => {
          return (
            <Card
              className="flex flex-row items-center p-4 border-none shadow-none cursor-pointer hover:shadow-md"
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
          )
        })
      }
    </div>
  );
}
