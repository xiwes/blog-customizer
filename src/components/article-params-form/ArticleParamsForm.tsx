import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { clsx } from 'clsx';

import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormActions = {
	onApply: (state: ArticleStateType) => void;
	onReset: () => void;
};

type ArticleParamsFormProps = {
	settings: {
		initial: ArticleStateType;
		applied: ArticleStateType;
	};
	actions: ArticleParamsFormActions;
};

export const ArticleParamsForm = ({ settings, actions }: ArticleParamsFormProps) => {
	const { initial: initialState, applied } = settings;
	const [isOpen, setIsOpen] = useState(false);
	const [formState, setFormState] = useState<ArticleStateType>(applied);

	const asideRef = useRef<HTMLElement | null>(null);
	const arrowButtonRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!isOpen) return;

		const handleOutsideClick = (event: MouseEvent) => {
			const target = event.target;
			if (!(target instanceof Node)) return;

			const isClickInsideAside = !!asideRef.current?.contains(target);
			const isClickOnArrow = !!arrowButtonRef.current?.contains(target);

			if (!isClickInsideAside && !isClickOnArrow) {
				setIsOpen(false);
			}
		};

		window.addEventListener('mousedown', handleOutsideClick);

		return () => {
			window.removeEventListener('mousedown', handleOutsideClick);
		};
	}, [isOpen]);

	const handleToggle = () => setIsOpen((prev) => !prev);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		actions.onApply(formState);
	};

	const handleReset = () => {
		setFormState(initialState);
		actions.onReset();
	};

	return (
		<>
			<div ref={arrowButtonRef}>
				<ArrowButton isOpen={isOpen} onClick={handleToggle} />
			</div>
			<aside
				ref={asideRef}
				className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				<form className={styles.form} onSubmit={handleSubmit}>
					<div className={styles.formContent}>
						<Text as='h2' size={31} weight={800} uppercase>
							Задайте параметры
						</Text>
						<Select
							title='шрифт'
							selected={formState.fontFamilyOption}
							options={fontFamilyOptions}
							onChange={(selected) =>
								setFormState((prev) => ({ ...prev, fontFamilyOption: selected }))
							}
						/>
						<Separator />
						<RadioGroup
							title='размер'
							name='fontSize'
							options={fontSizeOptions}
							selected={formState.fontSizeOption}
							onChange={(selected) =>
								setFormState((prev) => ({ ...prev, fontSizeOption: selected }))
							}
						/>
						<Separator />
						<Select
							title='цвет шрифта'
							selected={formState.fontColor}
							options={fontColors}
							onChange={(selected) =>
								setFormState((prev) => ({ ...prev, fontColor: selected }))
							}
						/>
						<Separator />
						<Select
							title='цвет фона'
							selected={formState.backgroundColor}
							options={backgroundColors}
							onChange={(selected) =>
								setFormState((prev) => ({ ...prev, backgroundColor: selected }))
							}
						/>
						<Separator />
						<Select
							title='ширина контента'
							selected={formState.contentWidth}
							options={contentWidthArr}
							onChange={(selected) =>
								setFormState((prev) => ({ ...prev, contentWidth: selected }))
							}
						/>
					</div>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='button' type='clear' onClick={handleReset} />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
