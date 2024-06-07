import {
Menubar,
MenubarMenu,
MenubarTrigger,
} from "@/components/ui/menubar"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function Home() {
  return (
    <div>
      <div className="flex justify-center gap-10 mb-8">
        <h1 className="text-2xl text-nowrap text-left font-bold font-mono">Cardápio Digital</h1>
        <Menubar className="w-full flex justify-center border-none">
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer hover:bg-accent hover:text-accent-foreground">Inicio</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer hover:bg-accent hover:text-accent-foreground">Produtos</MenubarTrigger>
          </MenubarMenu>
        </Menubar>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {
          [1,2,3].map(() => {
            return (
              <Card className="flex flex-row items-center p-4">
                <div className="flex flex-col w-full">
                  <CardHeader>
                    <CardTitle>Pizza Margherita</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      Mussarela , requeijão , presunto tomate e orégano
                    </CardDescription>
                    <p className="font-bold">Serve 4 pessoas</p>
                  </CardContent>
                  <CardFooter>
                    <p>R$ 45,00</p>
                  </CardFooter>
                </div>
                <img src="pizza.jpg" alt="" className="flex w-40 h-40 object-cover" />
              </Card>
            )
          })
        }
      </div>
    </div>
  )
}
