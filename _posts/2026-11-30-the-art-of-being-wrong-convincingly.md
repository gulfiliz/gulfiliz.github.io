---
layout: post
title: "The Art of Being Wrong Convincingly — A Field Guide to Logical Fallacies"
date: 2026-11-30
description: "From Aristotle's Sophists to our own intellectual habits: an essay on logical fallacies, ad hominem, and the freedom to be wrong."
tags: fragmenta, skepsis, EN
---

In the fourth century BCE, Aristotle wrote a short treatise called *Sophistical Refutations*, traditionally regarded as a continuation of his *Topics*. It is one of the earliest surviving systematic investigations in Western philosophy of how an argument can appear to be a genuine refutation without actually being one. Aristotle identified thirteen ways this could happen.

A little earlier, the Sophists had made a profession of teaching rhetoric in fifth-century Greece. Protagoras was associated with the notorious idea of making the weaker argument stronger; Gorgias was famous for his demonstrations of the power of speech. Much of our picture of the Sophists comes from their philosophical opponents, Plato and Aristotle. They were not all dishonest, and being able to argue both sides of a question is a valuable skill. But Aristotle was interested in the possibility of making the appearance of wisdom more profitable than wisdom itself.

Twenty-four centuries later, the Sophists would probably be delighted to discover how well their profession has survived.

Cable news, Twitter, political debates, advertising, courtrooms, academic papers...

The Sophists won. Not completely. But substantially.

One of the pleasures of reading Aristotle is recognizing people you met last Tuesday. :)

## Being Right for the Wrong Reasons

A **logical fallacy** is a defect in reasoning that can make an argument seem better supported than it actually is. In deductive logic, an argument is valid if its conclusion must be true whenever its premises are true; it is sound if it is valid and its premises are true. Validity belongs to an argument, not to a proposition. You can arrive at a perfectly true conclusion by spectacularly bad reasoning.

Consider the following argument:

$$
\begin{aligned}
P_1 &: \text{All dogs are mammals.} \\
P_2 &: \text{My cat is not a dog.} \\
\therefore C &: \text{My cat is not a mammal.}
\end{aligned}
$$

Now replace the cat with a shark. Both premises are still true, and this time the conclusion is true too. The inference remains invalid. Being right is one thing; having a good reason to be right is another.

**Formal fallacies** concern the structure of an inference. Take *affirming the consequent* and *denying the antecedent*, respectively:

$$
\begin{array}{c@{\qquad}c}
P\to Q & P\to Q\\
Q & \neg P\\
\therefore P & \therefore\neg Q
\end{array}
$$

Wet ground need not mean rain (someone could have watered the garden), and not studying need not mean failing an exam. Compare these with the valid forms, *modus ponens* and *modus tollens*:

$$
\begin{array}{c@{\qquad}c}
P\to Q & P\to Q\\
P & \neg Q\\
\therefore Q & \therefore\neg P
\end{array}
$$

The first mistake also occurs in science: "If my theory is correct, we will observe X. We observed X. Therefore, my theory is correct." In a Bayesian framework, an observation $$E$$ supports a hypothesis $$H$$ (given a nondegenerate prior) if

$$
P(E\mid H)>P(E\mid\neg H).
$$

The evidence need not be impossible under alternative hypotheses. A successful prediction is exciting; it is not a certificate of metaphysical truth.

The *undistributed middle*: all squares are rectangles, and all non-square rectangles are rectangles; therefore, all squares are non-square rectangles. In set notation, $$A\subseteq B$$ and $$C\subseteq B$$ do not imply $$A\subseteq C$$. Replace the geometrical objects with politically charged categories and a surprising number of people will happily accept precisely this form of reasoning.

**Informal fallacies** require attention to context, language, relevance, and evidence. They need not even be deductively invalid: $$P\therefore P$$ is valid, but if I ask you for a reason to believe $$P$$, repeating it is not going to be very helpful.

## A Brief Intellectual History of Our Bad Habits

Aristotle's [catalogue](https://classics.mit.edu/Aristotle/sophist_refut.html) distinguishes six fallacies arising from language (equivocation, amphiboly, combination, division, accent, and figure of speech) and seven outside it (accident, the move from a qualified to an unqualified statement, *ignoratio elenchi*, begging the question, consequent, false cause, and many questions). Consider the last one: "Have you stopped cheating on your exams?" If you have never cheated, neither yes nor no will do.

In the thirteenth-century *Summulae Logicales*, attributed to [Peter of Spain](https://plato.stanford.edu/entries/peter-spain/), we encounter *suppositio*, the theory of what a term stands for in a proposition. In "'Dog' has three letters," it stands for a word (*suppositio materialis*); in "Dog is a species," for a universal (*suppositio simplex*); in "A dog is barking outside," for an actual dog (*suppositio personalis*). A species with three letters would be an interesting discovery.

Francis Bacon's four **Idols**, in *Novum Organum* (1620), locate the sources of our errors in human tendencies (*idola tribus*), individual experience (*idola specus*), language (*idola fori*), and inherited systems of thought (*idola theatri*). Bacon was concerned with the habits of mind from which bad arguments emerge.

## A Field Guide to Human Ingenuity

The **straw man** is economical: replace your opponent's position with a more convenient one and refute that instead. Someone proposes stricter gun control; suddenly we are discussing the confiscation of everyone's guns. It is much easier to refute a position you have invented than a position you have taken the trouble to understand. I would rather encounter the strongest version of an argument I disagree with than congratulate myself on defeating its weakest caricature. Where is the intellectual satisfaction in that?

The **false dichotomy**: "You're either with us or against us." Of course, $$P\lor\neg P$$ is a tautology in classical logic, but the alternatives in a false dichotomy have not been shown to be exhaustive. Sharing someone's objective does not oblige you to endorse their proposed solution. Who gave you permission to decide what my options are?

A bad **slippery slope** takes us from a modest first step to an alarming destination: legalize marijuana today, and everyone will be using heroin within a decade. There can be genuine reasons for a chain of consequences (legal precedent, for example). The entertaining part of a bad slippery slope is how much of the causal mechanism we are apparently expected to supply ourselves.

*Post hoc ergo propter hoc* (after this, therefore because of this) is especially convenient when you already know whom you would like to blame. The economy improves: the president takes credit. It worsens: the president blames someone else. An economic graph with a vertical line marking an inauguration can look persuasive, but temporal precedence does not establish causation. Ice cream sales and drowning incidents increase together in warm weather. Should we ban ice cream? Randomized experiments and other [causal inference methods](https://miguelhernan.org/whatifbook) help us distinguish competing explanations under appropriate assumptions.

The **appeal to authority** needs some care. Expertise carries evidential weight. A Nobel laureate in physics is not automatically an authority on nutrition, ethics, or medieval literature. And if a Nobel laureate in physics presents a physical argument, that argument still has to survive the mathematics and the experiments.

The **appeal to ignorance** treats the failure to disprove something as proof of it (or vice versa). Yet absence of evidence can be evidence of absence when we would expect to find evidence if the claim were true. Failure to detect a particle with a sufficiently sensitive instrument is informative; failure to detect it with an instrument incapable of doing so is not. **Hasty generalization**, meanwhile, is a problem of insufficient or unrepresentative evidence. Three rigorous, independent studies may tell us more than thirty poorly designed ones, particularly if only positive results tend to get published.

Aristotle's **equivocation** is alive and well: "Evolution is just a theory. My theory about where I left my keys is also just a theory." The word has survived the conversation; its meaning has not. And when the sign says "Fine for parking here," consider the other meaning before leaving your car.

**Begging the question** assumes what is to be established. If the Bible is true because it is the word of God, and we know it is the word of God because the Bible tells us so, the conclusion has been assumed. A circle does not become less circular just because it is large enough that we cannot see where we started.

Then there is the **appeal to nature**: natural is good, artificial is bad. Arsenic is natural. Nature, I am afraid, has never promised to be kind to us. (This is distinct from G. E. Moore's *naturalistic fallacy* concerning moral goodness.) "As nature intended" makes me wonder when we established that nature had intentions. "Chemical-free" is my personal favorite. What, exactly, is left in the bottle? :)

The **genetic fallacy** judges a claim by its origin rather than its merits. A mathematical proof remains a proof even if the person who discovered it had repugnant beliefs. Its origins may give us reasons to examine its assumptions, but cannot substitute for that examination.

As a physicist, I am fond of the fallacies of **composition and division**. The properties of a many-body system can be quite different from the properties of its individual constituents. An excellent collection of players can form a terrible team; conversely, liquid water does not imply liquid hydrogen and oxygen at room temperature. Neither direction of inference is automatically justified.

We have certainly improved the technology of communication since Aristotle. I am less convinced that the improvement in our reasoning has been proportional.

## The Curious Case of Ad Hominem

Of all the ways in which human beings manage to evade an argument, my personal favorite is the one in which the argument mysteriously disappears and its author becomes the subject of discussion.

"You can't trust John's argument about climate change; he drove here in an SUV." John's vehicle does not refute the argument. His qualifications or financial interests may affect the reliability of his testimony, but they do not by themselves establish the falsity of his conclusion. That is the distinction between examining a source and committing an **ad hominem** fallacy.

Then there is *tu quoque* ("you too"): "You can't argue against lying; you've lied before." Perhaps I have. So what? My inconsistency may be worth pointing out, but it does not establish that my argument against lying is wrong. The diplomatic version is familiar: "You criticize our human rights record, but what about your own country's record?" Maybe both records are terrible. The original criticism remains unanswered.

Aristotle gave us a catalogue of our intellectual misdemeanors. Why are we so attached to them?

Daniel Kahneman popularized the distinction between relatively automatic (System 1) and deliberate (System 2) processing. Fast does not mean wrong, nor does slow mean right. We can reason quite deliberately in defense of our initial impressions. [Confirmation bias](https://doi.org/10.1037/1089-2680.2.2.175) favors information consistent with what we already believe; the [affect heuristic](https://doi.org/10.1016/j.ejor.2005.04.006) describes how feelings influence judgment; and [processing fluency](https://www.sciencedirect.com/science/article/pii/S1053810099903860) can make an easily understood claim feel more credible. Think of the satisfaction of hearing someone criticize a person you dislike. How much attention are you paying to the quality of the argument at that moment?

Would I accept the same reasoning if it were used to defend the opposite political or philosophical position? We should also distinguish mistakes from sophistry, or deliberately misleading argumentation. A fallacy alone is not evidence of deliberate deception. I am interested in a further question, which I would like to explore separately: why do we sometimes defend a belief even after recognizing that our argument for it was bad?

## The Limits of Fallacy-Hunting

There is some irony in learning the vocabulary of logical fallacies and then using it to avoid intellectual work. If I respond to an argument with "Ad hominem!" or "Straw man!" I still owe you an explanation. Naming a disease is not an explanation of its mechanism.

Beware of the **fallacy fallacy** (*argumentum ad logicam*): "Your argument contains a fallacy; therefore, your conclusion is false." If a shark is not a mammal, my terrible argument about dogs does not magically turn it into one. Ask what the argument establishes, whether its evidence is relevant, and whether you have refuted a conclusion or merely one way of reaching it.

I learn much more from discovering why something I was convinced of might be wrong than from establishing that somebody else is wrong.

Imagine how peculiar it would be if, in physics, we considered an experiment that contradicts our hypothesis a personal insult. We sometimes come quite close to this when the hypothesis concerns something in which we have invested a little more of ourselves.

Feynman put it well in his 1974 Caltech commencement address, [*Cargo Cult Science*](https://calteches.library.caltech.edu/51/2/CargoCult.htm):

> The first principle is that you must not fool yourself—and you are the easiest person to fool.

## On Intellectual Confidence and Its Counterfeits

I sometimes suspect I was born with an unusually sensitive ad hominem detector. I can smell one from miles away, occasionally before the person making the argument realizes what they are doing. :)

My maternal grandmother, an extraordinarily intelligent woman, deserves much of the credit for its early development. Some of my fondest childhood memories involve questioning the reasoning behind something she had said. What I remember most affectionately is her willingness to interrupt her own train of thought and ask, almost with the curiosity of a child herself, "You're right. Now, why did I say that?" I was fortunate to encounter intellectual humility long before I knew there was a name for it. She never confused being older with being right, and I never felt that I had to grow up before my questions deserved serious consideration.

My childhood relationship with insults was somewhat peculiar, too. Being called "four-eyes" struck me as an unimaginative observation about my dependence on corrective optics. And my buck teeth? Surely, there were more interesting things to ridicule about me than a configuration of teeth for which I could hardly claim authorship. Genetics had done most of the work there. I was often more curious about the psychological purpose of an insult than concerned with its intended effect. And when I realized that someone needed to win an argument badly enough to make it personal, I would occasionally let them have their victory. By then, I was already interested in a different question. :)

Having a sensitive fallacy detector, of course, does not make one immune to producing fallacies. That would be an unfortunate conclusion to reach in an essay about fallacies.

Over the years, I have spent more time trying to understand the psychology behind ad hominem than studying the fallacy itself. Identifying it is relatively trivial. Understanding why an otherwise intelligent, educated, and articulate human being feels the need to resort to it is a far more interesting problem.

What exactly happens psychologically when a disagreement about an idea becomes a judgment about the person who expressed it? At what point does the defense of an idea become the defense of one's identity? And why does diminishing another person's intellectual credibility seem to restore our own?

Someone's ignorance, arrogance, lack of credentials, or even thoroughly unpleasant personality cannot alter the truth value of a proposition. Mathematics, fortunately, remains remarkably indifferent to our personalities.

Perhaps what we should examine is the extent to which we have made being right a condition of our self-worth. If being wrong constitutes a psychological injury, intellectual disagreement becomes a dangerous activity. Under such circumstances, one can accumulate an impressive amount of knowledge and still remain intellectually incapable of being corrected.

When was the last time you found yourself more interested in establishing the intellectual inadequacy of the person disagreeing with you than in investigating the possibility that they might actually be right?

I suspect the answer would tell us considerably more about our intellectual maturity than our academic credentials ever could.

After all, if your intellectual confidence depends on the intellectual inferiority of those who disagree with you, I am not entirely sure what it is that you are confident about. :)

## How to Survive It (and Perhaps Enjoy It)

I do not expect ad hominem to disappear from human discourse. Our capacity for irrationality is, rather amusingly, facilitated by some of the same cognitive faculties that make rational thought possible. I find that wonderfully human.

You do not need a degree in philosophy, nor do you need to spend your evenings reading Aristotle, although I would certainly recommend the latter. Understanding logical fallacies offers a peculiar kind of freedom: once you recognize the structure of a bad argument, you can decide whether it deserves any more space in your mind. Not everything needs to be answered, defended, or even remembered.

The people I choose to keep close to me come from different educational, economic, and cultural backgrounds. They tend to share the ability to recognize the distinction between questioning an idea and attacking the person who holds it. Some know the terminology; others have never heard the expression *ad hominem* in their lives, yet understand the distinction perfectly well. I have little interest in whether someone knows the Latin name for a fallacy if they cannot recognize it in their own reasoning.

What I value most in these relationships is the freedom to be honest. I love being around people with whom I can be wrong without losing their respect, and disagree without losing their affection. To be corrected, to change my mind, and to offer others the same liberty.

And as for the occasional ad hominem directed at you? Don't make a career out of fighting it. Recognize it, be curious about it, and, if you can, enjoy the little psychological spectacle unfolding before you. You are under no intellectual obligation to participate in every argument to which you have been invited.

Life is short, the universe is fascinating, and surely we have more interesting things to think about. :)

---

## Further Reading

**History and logic**

- Aristotle, [*On Sophistical Refutations*](https://classics.mit.edu/Aristotle/sophist_refut.html), translated by W. A. Pickard-Cambridge. Start with Chapters 1, 4, and 5.
- Aristotle, *Prior Analytics*. For the foundations of syllogistic logic.
- Francis Bacon, *Novum Organum* (1620), Book I, especially Aphorisms 39–68.
- William of Ockham, *Summa Logicae* (c. 1323). A deeper excursion into medieval logic.
- C. L. Hamblin, *Fallacies* (1970). A historically and philosophically important critique of the textbook treatment of fallacies.
- Irving M. Copi, Carl Cohen, and Kenneth McMahon, *Introduction to Logic*, 14th ed. For formal and informal logic.
- Douglas N. Walton, *Informal Logic: A Handbook for Critical Argument* (1989). Cambridge University Press.
- Stanford Encyclopedia of Philosophy: [Fallacies](https://plato.stanford.edu/archives/win2024/entries/fallacies/index.html), [The Sophists](https://plato.stanford.edu/entries/sophists/), and [Aristotle's Logic](https://plato.stanford.edu/entries/aristotle-logic/).
- G. E. Moore, *Principia Ethica* (1903), Chapter I. For the naturalistic fallacy in its original philosophical context.

**Cognition, evidence, and scientific reasoning**

- Daniel Kahneman, *Thinking, Fast and Slow* (2011). A readable introduction to heuristics and judgment.
- Jonathan St. B. T. Evans and Keith E. Stanovich, ["Dual-Process Theories of Higher Cognition: Advancing the Debate"](https://doi.org/10.1177/1745691612460685), *Perspectives on Psychological Science* 8 (2013), 223–241.
- Raymond S. Nickerson, ["Confirmation Bias: A Ubiquitous Phenomenon in Many Guises"](https://doi.org/10.1037/1089-2680.2.2.175), *Review of General Psychology* 2 (1998), 175–220.
- Paul Slovic, Melissa L. Finucane, Ellen Peters, and Donald G. MacGregor, ["The Affect Heuristic"](https://doi.org/10.1016/j.ejor.2005.04.006), *European Journal of Operational Research* 177 (2007), 1333–1352.
- Rolf Reber and Norbert Schwarz, ["Effects of Perceptual Fluency on Judgments of Truth"](https://www.sciencedirect.com/science/article/pii/S1053810099903860), *Consciousness and Cognition* 8 (1999), 338–342.
- Miguel A. Hernán and James M. Robins, [*Causal Inference: What If*](https://miguelhernan.org/whatifbook). For readers interested in the mathematical and methodological details of causal reasoning.
- Richard P. Feynman, ["Cargo Cult Science"](https://calteches.library.caltech.edu/51/2/CargoCult.htm) (1974). On scientific integrity and the problem of fooling ourselves.
