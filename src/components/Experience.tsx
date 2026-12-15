import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import careerData from "@/data/career.json";
import educationData from "@/data/education.json";
import researchData from "@/data/research.json";
import { careerSchema, educationSchema, researchSchema } from "@/lib/schemas";
import T from "./T";
import Timeline from "./Timeline";
import { Card, CardContent } from "./ui/Card";

export default function Experience() {
  const career = careerSchema.parse(careerData).career;
  const research = researchSchema.parse(researchData).research;
  const education = educationSchema.parse(educationData).education;

  return (
    <Tabs defaultValue="experience">
      <TabsList className="mb-2 grid w-full grid-cols-3">
        <TabsTrigger value="experience">
          <T en="Experience" km="បទពិសោធន៍" />
        </TabsTrigger>
        <TabsTrigger value="research">
          <T en="Research" km="ការស្រាវជ្រាវ" />
        </TabsTrigger>
        <TabsTrigger value="education">
          <T en="Education" km="ការសិក្សា" />
        </TabsTrigger>
      </TabsList>
      <TabsContent value="experience">
        <Timeline experience={career}></Timeline>
      </TabsContent>
      <TabsContent value="research">
        {research.length > 0 ? (
          <Timeline experience={research} />
        ) : (
          <Card>
            <CardContent className="p-8 text-center text-sm text-muted-foreground">
              <T en="Research coming soon." km="ការស្រាវជ្រាវនឹងមកដល់ឆាប់ៗ។" />
            </CardContent>
          </Card>
        )}
      </TabsContent>
      <TabsContent value="education">
        <Timeline experience={education}></Timeline>
      </TabsContent>
    </Tabs>
  );
}
