import type { Metadata } from "next"
import Image from "next/image"
import CallToAction from "@/components/CallToAction"
import FadeIn from "@/components/FadeIn"
import styles from "./page.module.css"

export const metadata: Metadata = {
	title: "Tentang Kami | SGN Studio",
	description: "Visi, misi, dan profil founder SGN Studio, firma arsitek di Bali sejak 2022.",
}

export default function About() {
	return (
		<main>
			<div className={`section ${styles["about"]}`}>
				<section className={styles["about__studio"]}>
					<p className={styles["about__est"]}>est. 2022</p>
					<Image className={styles["about__logo"]} src='/logo.png' width={917} height={342} alt='SGN Studio' sizes='(max-width: 992px) 100vw, 560px' priority />
					<div data-fade>
						<h1 className={`h2 ${styles["about__title"]}`}>Visi &amp; Misi</h1>
						<p>SGN Studio memiliki Visi menjadi firma arsitek yang representatif dengan zaman.</p>
						<p>Misi kami yakni mampu membantu klien dalam mewujudkan impian dalam bentuk desain serta pemikiran desain.</p>
					</div>
				</section>

				<aside className={styles["about__profile"]} data-fade>
					<Image className={styles["about__photo"]} src='/founder.jpg' width={411} height={563} alt='I Gde Arya Krishna Paramarta, founder SGN Studio' sizes='(max-width: 992px) 80vw, 330px' />
					<p>
						Ar. Ir. I Gde <strong>Arya</strong>
						<br />
						Krishna Paramarta
						<br />
						S.T., M.Ars, P.Ars IAI
					</p>
					<p className={styles["about__role"]}>founder SGN Studio</p>
				</aside>
			</div>
			<CallToAction />
			<FadeIn />
		</main>
	)
}
