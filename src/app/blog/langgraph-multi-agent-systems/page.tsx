import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react" // Icons fixed;

export const metadata: Metadata = {
  title: "Multi-Agent System Orchestration with LangGraph | Vishal Patel",
  description:
    "Learn how to build stateful multi-agent workflows using LangGraph. Discover supervisor routing, state sharing, and task validation loops.",
  keywords: ["LangGraph Tutorial", "Multi-Agent Architecture", "AI Agents State", "Python AI Engineering"],
};

export default function BlogPostPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background text-foreground py-12">
        <article className="container mx-auto px-4 max-w-3xl">
          {/* Back button */}
          <Button variant="ghost" size="sm" asChild className="mb-8 hover:bg-muted">
            <Link href="/blog" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </Button>

          {/* Article Header */}
          <div className="mb-10 border-b border-muted pb-8">
            <div className="flex gap-2 mb-4">
              <Badge variant="outline" className="border-primary/30 text-primary">AI Agents</Badge>
              <Badge variant="outline" className="border-cyber/30 text-cyber-400">Tutorial</Badge>
            </div>
            <h1 className="text-3xl font-extrabold sm:text-4xl md:text-5xl leading-tight mb-6">
              Orchestrating Stateful Multi-Agent Systems with LangGraph
            </h1>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                By Vishal Patel
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                June 10, 2026
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                8 min read
              </span>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-invert max-w-none text-muted-foreground space-y-6 leading-relaxed text-base">
            <p>
              In the early days of Generative AI, single-prompt instructions or simple chains (like LangChain Expressives) were enough to showcase the capabilities of Large Language Models (LLMs). However, as we deploy these systems into production, we quickly hit ceiling limits: single agents struggle to handle multiple distinct tasks, hallucinate when choosing between dozens of tool calls, and get stuck in endless loops.
            </p>
            <p>
              The solution? **Multi-Agent Systems**. By breaking a large task down into specialized roles and orchestrating them with a strict supervisor agent, we can build highly stable pipelines. Today, we'll look at how to implement this using **LangGraph**, LangChain's framework for stateful, multi-agent orchestrations.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Why LangGraph?</h2>
            <p>
              Unlike traditional DAG (Directed Acyclic Graph) libraries, LangGraph excels at representing **cyclic graphs**. This is critical for agents because reasoning loops, human-in-the-loop approvals, and self-validation routines are inherently cyclic:
            </p>
            <ol className="list-decimal list-inside space-y-2 pl-4">
              <li>An agent generates a draft (e.g. SQL query).</li>
              <li>A validator reviews the code and spots an error.</li>
              <li>The graph cycles back to the generator with the error feedback to request a revision.</li>
            </ol>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">The Supervisor Routing Architecture</h2>
            <p>
              One of the most robust patterns in multi-agent design is the **Supervisor Agent**. The supervisor is a centralized router node that holds the global state, decides which specialized agent should run next, and decides when the final output is complete.
            </p>

            <h3 className="text-lg font-bold text-foreground mt-6 mb-3">Defining the Shared Graph State</h3>
            <p>
              Every node in LangGraph receives and modifies a shared state object. Here is how we define it in Python:
            </p>
            <pre className="bg-muted/50 border rounded-xl p-4 overflow-x-auto text-xs text-foreground/90 font-mono">
{`from typing import TypedDict, Annotated, Sequence
from langchain_core.messages import BaseMessage
from langgraph.graph.message import add_messages

class AgentState(TypedDict):
    # The list of messages in the conversation
    messages: Annotated[Sequence[BaseMessage], add_messages]
    # The supervisor's current task routing target
    next_agent: str
    # The final validation approved flag
    approved: bool`}
            </pre>

            <h3 className="text-lg font-bold text-foreground mt-6 mb-3">Building Node Router Decisions</h3>
            <p>
              The supervisor node acts as a decision block. It analyzes the message history and selects the target sub-agent:
            </p>
            <pre className="bg-muted/50 border rounded-xl p-4 overflow-x-auto text-xs text-foreground/90 font-mono">
{`from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from pydantic import BaseModel, Field

# Define supervisor decision schema
class RouterDecision(BaseModel):
    next: str = Field(description="The next agent to invoke. Must be one of: coder, tester, writer, or FINISH.")

def supervisor_node(state: AgentState):
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are the supervisor directing a coding task. Route work dynamically. Choose next node."),
        ("placeholder", "{messages}")
    ])
    
    model = ChatOpenAI(model="gpt-4o").with_structured_output(RouterDecision)
    chain = prompt | model
    decision = chain.invoke({"messages": state["messages"]})
    
    return {"next_agent": decision.next}`}
            </pre>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Production Best Practices</h2>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li><strong>Model Selection Routing:</strong> Use expensive models (like Claude 3.5 Sonnet) for the supervisor planning node, and cheaper, faster models (like GPT-4o-mini) for straightforward worker nodes.</li>
              <li><strong>Strict Memory Management:</strong> Implement short-term database buffers (Redis) to summarize older tokens, avoiding context window overflows in long agent conversation loops.</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Conclusion</h2>
            <p>
              By shifting from single linear chains to stateful graph cycles, you unlock a new tier of automation reliability. LangGraph provides the underlying engine for checkpointing, error recovery, and tool management necessary to make these architectures practical in enterprise contexts.
            </p>
          </div>

          {/* Book Session CTA */}
          <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-ai-950/20 to-cyber-950/20 p-8 text-center mt-12">
            <h3 className="text-2xl font-bold mb-4">Ready to implement agentic systems?</h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              I consult on and build custom multi-agent routing graphs and tool integrations tailored for your workflows.
            </p>
            <Button asChild>
              <Link href="/contact?service=agents">
                Get an Agent Architecture Proposal
              </Link>
            </Button>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
